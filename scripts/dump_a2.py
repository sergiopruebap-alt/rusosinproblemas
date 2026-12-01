import re
src=open('src/lib/russian-data.ts',encoding='utf-8').read()
pat=re.compile(r'nsv:\s*"([^"]+)".*?translation:\s*"([^"]+)".*?level:\s*"([^"]+)".*?book:\s*"([^"]+)"', re.S)
seen=set()
out=[]
for m in pat.finditer(src):
    nsv,trans,level,book=m.group(1),m.group(2),m.group(3),m.group(4)
    if 'Россию 2' in book and level=='A2':
        if nsv not in seen:
            seen.add(nsv)
            out.append((nsv,trans))
# write to file
with open('extract/a2_verbs.txt','w',encoding='utf-8') as f:
    f.write(str(len(out))+'\n')
    for n,t in out:
        f.write(n+' | '+t+'\n')
print('done',len(out))