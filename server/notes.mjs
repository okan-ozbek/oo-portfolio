import { randomUUID } from 'node:crypto';
import { renderNoteMarkdown } from './blog-markdown.mjs';
import { HttpError, readJson } from './http.mjs';

const collection = '/api/admin/notes';
const notePath = /^\/api\/admin\/notes\/([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/;
const metadata = 'id, title, version, created_at AS createdAt, updated_at AS updatedAt';
const maxBodyBytes = 640_000;

function readMarkdown(markdown) {
  if (typeof markdown !== 'string' || markdown.length > 100_000) throw new HttpError(400, 'Use up to 100,000 Markdown characters.');
  return markdown;
}

export function createNotes({ db, send, now }) {
  db.exec(`CREATE TABLE IF NOT EXISTS workspace_notes (
    id TEXT PRIMARY KEY, title TEXT NOT NULL, markdown TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL, updated_at TEXT NOT NULL
  ) STRICT;`);

  const list = db.prepare(`SELECT ${metadata} FROM workspace_notes ORDER BY updated_at DESC, rowid DESC`);
  const find = db.prepare(`SELECT ${metadata}, markdown FROM workspace_notes WHERE id = ?`);
  const insert = db.prepare('INSERT INTO workspace_notes (id, title, markdown, created_at, updated_at) VALUES (?, ?, ?, ?, ?)');
  const update = db.prepare('UPDATE workspace_notes SET title = ?, markdown = ?, updated_at = ?, version = version + 1 WHERE id = ? AND version = ?');
  const remove = db.prepare('DELETE FROM workspace_notes WHERE id = ? AND version = ?');
  const timestamp = () => new Date(now()).toISOString();

  function getNote(id) {
    const note = find.get(id);
    if (!note) throw new HttpError(404, 'Note not found.');
    return note;
  }

  return async function notesRoute(req, res, url) {
    const path = url.pathname;
    if (path === `${collection}/preview` && req.method === 'POST') {
      const { markdown } = await readJson(req, maxBodyBytes);
      send(res, 200, { html: renderNoteMarkdown(readMarkdown(markdown)) });
      return true;
    }
    if (path === collection && req.method === 'GET') {
      send(res, 200, { notes: list.all() });
      return true;
    }
    const id = notePath.exec(path)?.[1];
    if (id && req.method === 'GET') {
      send(res, 200, { note: getNote(id) });
      return true;
    }
    if (id && req.method === 'DELETE') {
      const { version } = await readJson(req);
      if (getNote(id).version !== version || !remove.run(id, version).changes) {
        throw new HttpError(409, 'This note changed in another window. Reopen it before deleting.');
      }
      send(res, 200, { ok: true });
      return true;
    }
    const creating = path === collection && req.method === 'POST';
    if (!creating && !(id && req.method === 'PUT')) return false;
    const { title: value, markdown: source, version } = await readJson(req, maxBodyBytes);
    const title = typeof value === 'string' ? value.trim() : '';
    if (!title || title.length > 180) throw new HttpError(400, 'Enter a title of 1–180 characters.');
    const markdown = readMarkdown(source);
    if (creating) {
      const newId = randomUUID(), time = timestamp();
      insert.run(newId, title, markdown, time, time);
      send(res, 201, { note: getNote(newId) });
    } else {
      const note = getNote(id);
      const changed = note.title !== title || note.markdown !== markdown;
      if (note.version !== version || (changed && !update.run(title, markdown, timestamp(), id, version).changes)) {
        throw new HttpError(409, 'This note changed in another window. Copy your edits before reopening it.');
      }
      send(res, 200, { note: getNote(id) });
    }
    return true;
  };
}
