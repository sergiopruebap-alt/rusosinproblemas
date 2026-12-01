p='src/lib/flashcard-draft/stress.ts'
s=open(p,encoding='utf-8').read()
if 'красный:' not in s:
    s=s.replace('\n};\n', '\n  красный: "кра́сный",\n};\n', 1)
    open(p,'w',encoding='utf-8').write(s)
    print('done')
else:
    print('already')