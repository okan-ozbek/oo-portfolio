/* eslint-disable @next/next/no-img-element */
import {useEffect,useRef} from 'react';
export function BlogArtwork({src,position='center',preset,seed='',playing=true}:{preset?:string|null;seed?:string;src:string;position?:string;playing?:boolean}){
  const host=useRef<HTMLDivElement>(null);
  // Keep the poster still while reading. Only the active article gets a brief preview.
  useEffect(()=>{
    const element=host.current;if(!element||!preset)return;
    let cancelled=false,canvas:HTMLCanvasElement|undefined;
    let instance:ReturnType<typeof import('../lib/technical-visuals').mountTechnicalArt>|undefined;
    const article=element.closest('article') ?? element;
    let timer:number|undefined;
    const stop=()=>{window.clearTimeout(timer);instance?.setPlaying(false);};
    const preview=()=>{
      if(!playing || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      window.clearTimeout(timer);
      instance?.setPlaying(true);
      timer=window.setTimeout(stop,4000);
    };
    void import('../lib/technical-visuals').then(({mountTechnicalArt})=>{
      if(cancelled)return;
      canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');element.append(canvas);
      instance=mountTechnicalArt(element,preset,seed,false);
      article.addEventListener('pointerenter',preview);
      article.addEventListener('focusin',preview);
      article.addEventListener('pointerleave',stop);
      article.addEventListener('focusout',stop);
    }).catch(()=>{instance?.dispose();canvas?.remove();});
    return()=>{
      cancelled=true;
      window.clearTimeout(timer);
      article.removeEventListener('pointerenter',preview);
      article.removeEventListener('focusin',preview);
      article.removeEventListener('pointerleave',stop);
      article.removeEventListener('focusout',stop);
      instance?.dispose();canvas?.remove();
    };
  },[preset,seed,playing]);
  // This image is present in server HTML and remains visible if JS fails.
  return <div className="blog-art" data-art-preset={preset||undefined} ref={host}><img src={src} alt="" loading="lazy" style={{objectPosition:position}}/></div>;
}
