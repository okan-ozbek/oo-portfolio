import { bindComposerModes, createMarkdownEditor } from '/blog/assets/markdown-editor.js';
import { enhanceContent } from '/blog/assets/reader.js';
import { formatMarkdown } from './blog-format.js';
import { icon } from './icons.js';

const $ = id => document.getElementById(id);
const date = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });

export function initNotes({ api, toast }) {
  const list = $('notes-list'), count = $('notes-count'), newButton = $('note-new'), listError = $('notes-error');
  const editorDialog = $('note-editor-dialog'), deleteDialog = $('note-delete-dialog');
  const form = $('note-form'), deleteForm = $('note-delete-form');
  const title = $('note-title'), panes = $('note-editor-panes'), preview = $('note-preview');
  const editor = createMarkdownEditor($('note-markdown'), { enhance: enhanceContent, onLimit: toast });
  let notes = [], editing = null, deleting = null, busy = false;
  let epoch = 0, listVersion = 0, previewVersion = 0;

  function renderList() {
    list.replaceChildren();
    count.textContent = String(notes.length);
    $('notes-empty').hidden = notes.length > 0;
    for (const note of notes) {
      const row = document.createElement('li');
      const open = document.createElement('button');
      open.type = 'button'; open.className = 'note-open';
      const name = document.createElement('strong'); name.textContent = note.title;
      const time = document.createElement('time');
      time.dateTime = note.updatedAt;
      time.textContent = date.format(new Date(note.updatedAt));
      open.append(name, time);
      open.addEventListener('click', () => void openNote(note.id));

      const remove = document.createElement('button');
      remove.type = 'button'; remove.className = 'action-button destructive';
      remove.setAttribute('aria-label', `Delete ${note.title}`);
      remove.title = 'Delete note';
      remove.append(icon('trash'));
      remove.addEventListener('click', () => {
        if (busy) return;
        deleting = note;
        $('note-delete-name').textContent = note.title;
        $('note-delete-error').textContent = '';
        deleteDialog.showModal();
      });
      row.append(open, remove);
      list.append(row);
    }
  }

  async function refresh() {
    const version = ++listVersion;
    listError.textContent = '';
    const data = await api('notes');
    if (version !== listVersion) return;
    notes = data.notes;
    renderList();
  }

  async function renderPreview() {
    const version = ++previewVersion;
    if (!editorDialog.open || panes.dataset.mode !== 'preview') return;
    preview.textContent = 'Loading preview…';
    try {
      const { html } = await api('notes/preview', { method: 'POST', body: { markdown: editor.value } });
      if (version !== previewVersion) return;
      preview.innerHTML = html;
      if (!editor.value.trim()) preview.textContent = 'Your note is empty.';
      await enhanceContent(preview);
    } catch (error) {
      if (version === previewVersion) preview.textContent = error.message;
    }
  }

  function showEditor(note) {
    editing = note;
    title.value = note.title;
    editor.value = note.markdown;
    $('note-editor-heading').textContent = note.id ? 'Edit note' : 'New note';
    $('note-save-error').textContent = '';
    editorDialog.showModal();
    editor.measure();
    void renderPreview();
  }

  async function openNote(id) {
    if (busy) return;
    busy = true;
    listError.textContent = '';
    const current = epoch;
    try {
      const { note } = await api(`notes/${id}`);
      if (current === epoch && !$('notes-view').hidden) showEditor(note);
    } catch (error) {
      if (current === epoch) listError.textContent = error.message;
    } finally { busy = false; }
  }

  function setDisabled(target, disabled) {
    for (const control of target.elements) control.disabled = disabled;
    if (target === form) editor.disabled = disabled;
  }

  function finishChange(dialog, updatedNotes, message) {
    listVersion++;
    notes = updatedNotes;
    dialog.close();
    renderList();
    newButton.focus();
    toast(message);
  }

  bindComposerModes(editor, panes, editorDialog.querySelectorAll('[data-note-mode]'), () => void renderPreview());
  for (const tool of editorDialog.querySelectorAll('[data-notes-format]')) {
    tool.append(icon(tool.dataset.icon));
    tool.addEventListener('click', () => {
      const edit = formatMarkdown(editor.value, editor.selectionStart, editor.selectionEnd, tool.dataset.notesFormat);
      editor.setRangeText(edit.text, edit.start, edit.end);
      editor.setSelectionRange(edit.selectionStart, edit.selectionEnd);
      if (panes.dataset.mode === 'preview') void renderPreview();
      else editor.focus();
    });
  }
  editorDialog.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
      event.preventDefault();
      if (!busy) form.requestSubmit();
    }
  });

  function createNote() {
    if (!busy) showEditor({ title: '', markdown: '' });
  }
  newButton.addEventListener('click', createNote);
  $('note-empty-new').addEventListener('click', createNote);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!editing || busy) return;
    const { id, version } = editing, current = epoch;
    const body = { title: title.value, markdown: editor.value, version };
    busy = true;
    setDisabled(form, true);
    $('note-save-error').textContent = '';
    try {
      const { note } = await api(id ? `notes/${id}` : 'notes', { method: id ? 'PUT' : 'POST', body });
      if (current === epoch) finishChange(editorDialog, [note, ...notes.filter(item => item.id !== note.id)], 'Note saved.');
    } catch (error) {
      if (current === epoch) $('note-save-error').textContent = error.message;
    } finally {
      setDisabled(form, false);
      busy = false;
    }
  });
  deleteForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!deleting || busy) return;
    const { id, version } = deleting, current = epoch;
    busy = true;
    setDisabled(deleteForm, true);
    $('note-delete-error').textContent = '';
    try {
      await api(`notes/${id}`, { method: 'DELETE', body: { version } });
      if (current === epoch) finishChange(deleteDialog, notes.filter(note => note.id !== id), 'Note deleted.');
    } catch (error) {
      if (current === epoch) $('note-delete-error').textContent = error.message;
    } finally {
      setDisabled(deleteForm, false);
      busy = false;
    }
  });

  const dirty = () => editing && (editor.value !== editing.markdown || title.value !== editing.title);
  function clearEditor() {
    editing = null;
    previewVersion++;
    title.value = '';
    editor.value = '';
    preview.replaceChildren();
  }
  for (const id of ['note-close', 'note-cancel']) $(id).addEventListener('click', () => editorDialog.close());
  $('note-delete-cancel').addEventListener('click', () => deleteDialog.close());
  editorDialog.addEventListener('cancel', event => { if (busy || dirty()) event.preventDefault(); });
  deleteDialog.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
  editorDialog.addEventListener('close', () => { if (!editorDialog.open) clearEditor(); });
  deleteDialog.addEventListener('close', () => { if (!deleteDialog.open) deleting = null; });
  window.addEventListener('beforeunload', event => {
    if (editorDialog.open && (dirty() || busy)) { event.preventDefault(); event.returnValue = ''; }
  });

  return {
    refresh,
    reset() {
      epoch++;
      listVersion++;
      editorDialog.close();
      deleteDialog.close();
      clearEditor();
      deleting = null;
      notes = [];
      list.replaceChildren();
      count.textContent = '0';
      listError.textContent = '';
      $('notes-empty').hidden = true;
    },
  };
}
