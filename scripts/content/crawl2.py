import re,os,sys,time,urllib.request,urllib.parse
d=sys.argv[1]
def have(): return {f.replace('__','/').replace('.html','').lower() for f in os.listdir(d)}
def links():
    out=set()
    for f in os.listdir(d):
        s=open(os.path.join(d,f),encoding='utf-8',errors='ignore').read()
        i=s.find('data-element-type="section"'); j=s.find('logo_footer_white'); s=s[i:j if j>i else len(s)]
        for h in re.findall(r'href="([^"#?]+)"',s):
            h=h.replace('https://www.gururamana.org','').replace('http://www.gururamana.org','')
            if h.startswith(('mailto','tel','javascript','http')) or not h.startswith('/'): continue
            if re.search(r'\.\w{2,4}$',h): continue
            out.add(h.rstrip('/'))
    return out
for rnd in range(3):
    todo=[h for h in links() if urllib.parse.unquote(h).strip('/').lower() not in {urllib.parse.unquote(x) for x in have()} and h.strip('/').lower() not in have()]
    print('round',rnd,len(todo))
    if not todo: break
    for h in sorted(todo):
        fn=os.path.join(d,h.strip('/').replace('/','__')+'.html')
        if os.path.exists(fn): continue
        for attempt in range(3):
            try:
                url='https://www.gururamana.org'+urllib.parse.quote(urllib.parse.unquote(h))
                r=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=30)
                open(fn,'wb').write(r.read()); print('ok',h); break
            except Exception as e:
                print('err',h,e); time.sleep(2)
        time.sleep(0.3)
