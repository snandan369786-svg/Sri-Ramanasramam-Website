import os,re,sys,time,urllib.request,urllib.parse
lst,out=sys.argv[1],sys.argv[2]
ok=fail=skip=0
for path in open(lst).read().split():
    name=re.sub(r"[^A-Za-z0-9._/-]+","-",urllib.parse.unquote(path).strip("/"))
    name=re.sub(r"(^|/)\.+",r"\1",name)
    dst=os.path.join(out,name)
    if os.path.exists(dst) and os.path.getsize(dst)>0: skip+=1; continue
    os.makedirs(os.path.dirname(dst),exist_ok=True)
    url="https://www.gururamana.org"+urllib.parse.quote(urllib.parse.unquote(path))
    for a in range(3):
        try:
            data=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=40).read()
            open(dst,'wb').write(data); ok+=1; break
        except Exception as e:
            if a==2: fail+=1; print('FAIL',path,e,flush=True)
            time.sleep(2)
print('ok',ok,'skip',skip,'fail',fail,flush=True)
