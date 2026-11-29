import sys, os, re, json, html
from html.parser import HTMLParser
VOID={'br','img','hr','meta','link','input','source','wbr'}
class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.blocks=[]; s.stack=[]; s.cur=None; s.skip=0; s.inmain=False; s.depth=0; s.maindepth=None; s.link=None; s.ttag=None; s.row=None
    def flush(s):
        if s.cur and s.cur['text'].strip():
            s.cur['text']=re.sub(r'[ \t ​]+',' ',s.cur['text']).strip(); s.blocks.append(s.cur)
        s.cur=None
    def handle_starttag(s,t,a):
        a=dict(a)
        if t in ('script','style','svg','noscript'): s.skip+=1; return
        if s.skip: return
        if t=='header' or t=='footer' or a.get('data-headercontainer') is not None: pass
        if t in ('h1','h2','h3','h4','h5','h6','p','li','blockquote','td','th','figcaption'):
            s.flush(); s.cur={'t':t,'text':'','links':[]}
        elif t=='br' and s.cur: s.cur['text']+='\n'
        elif t=='tr': s.flush(); s.blocks.append({'t':'tr'})
        elif t=='a':
            s.link={'href':a.get('href',''),'text':''}
        elif t=='img':
            s.flush(); b={'t':'img','src':a.get('src') or a.get('data-src',''),'alt':a.get('alt','')}
            if a.get('data-src') and a.get('src') and a.get('data-src')!=a.get('src'): b['full']=a['data-src']
            if s.link is not None and s.link.get('href'): b['href']=s.link['href']; s.link['img']=True
            s.blocks.append(b)
        elif t=='iframe':
            s.blocks.append({'t':'iframe','src':a.get('src') or a.get('data-src','')})
        elif t=='li' : pass
        if a.get('data-element-type')=='playlist': s.blocks.append({'t':'audio','src':a.get('data-src','')})
        if a.get('data-element-type')=='map': s.blocks.append({'t':'map','attrs':{k:v for k,v in a.items() if 'map' in k or 'lat' in k or 'lng' in k}})
        if t=='div' and a.get('data-element-type') in ('text','heading','image','iconHeadingText','section') : pass
        if t not in VOID: s.stack.append(t)
    def handle_endtag(s,t):
        if t in ('script','style','svg','noscript'): s.skip=max(0,s.skip-1); return
        if s.skip: return
        if t=='a' and s.link:
            if s.link.get('img') and s.link['text'].strip() and s.cur is None: s.blocks.append({'t':'a','href':s.link['href'],'text':s.link['text'].strip()})
            elif s.cur is not None and s.link['href'] and s.link['text'].strip(): s.cur['links'].append({'href':s.link['href'],'text':s.link['text'].strip()})
            elif s.cur is None and s.link['href'] and s.link['text'].strip(): s.blocks.append({'t':'a','href':s.link['href'],'text':s.link['text'].strip()})
            s.link=None
        if t in ('h1','h2','h3','h4','h5','h6','p','li','blockquote','td','th','figcaption','div'): s.flush()
    def handle_data(s,d):
        if s.skip: return
        if s.link is not None: s.link['text']+=d
        if s.cur is not None: s.cur['text']+=d
        elif d.strip() and not s.skip:
            s.cur={'t':'div','text':d,'links':[]}
def main_html(raw):
    i=raw.find('id="thememaincontent"')
    if i<0: i=raw.find('data-element-type="section"')
    j=raw.rfind('<footer')
    if j<i: j=len(raw)
    # Footer in zoho: data-footercontainer
    k=raw.find('data-footercontainer')
    if k>i: j=min(j,k)
    return raw[i:j]
src,dst=sys.argv[1],sys.argv[2]; os.makedirs(dst,exist_ok=True)
for f in sorted(os.listdir(src)):
    raw=open(os.path.join(src,f),encoding='utf-8',errors='ignore').read()
    title=html.unescape(re.search(r'<title>(.*?)</title>',raw,re.S).group(1)) if '<title>' in raw else ''
    desc=re.search(r'<meta name="description" content="([^"]*)"',raw)
    p=P(); p.feed(main_html(raw)); p.flush()
    out={'file':f,'title':title,'description':html.unescape(desc.group(1)) if desc else '','blocks':p.blocks}
    json.dump(out,open(os.path.join(dst,f.replace('.html','.json')),'w'),ensure_ascii=False,indent=0)
    # readable dump
    with open(os.path.join(dst,f.replace('.html','.txt')),'w') as w:
        w.write(f'# {title}\n')
        for b in p.blocks:
            if b['t']=='img': w.write(f"[IMG {b['src']} | {b['alt']}]" + (f" -> {b['href']}" if b.get('href') else '') + "\n")
            elif b['t'] in ('iframe','audio'): w.write(f"[{b['t'].upper()} {b['src']}]\n")
            elif b['t']=='tr': w.write('---row\n')
            elif b['t']=='a': w.write(f"[LINK {b['text']} -> {b['href']}]\n")
            elif b['t']=='map': w.write(f"[MAP {b['attrs']}]\n")
            else:
                w.write(f"<{b['t']}> {b['text']}\n")
                for l in b['links']: w.write(f"   (link: {l['text']} -> {l['href']})\n")
