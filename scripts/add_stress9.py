p='src/lib/flashcard-draft/stress.ts'
s=open(p,encoding='utf-8').read()
additions = [('площадь','пло́щадь'),('храм','храм'),('здание','зда́ние')]
for w,stressed in additions:
    if w+':' not in s:
        s=s.replace('\n};\n', f'\n  {w}: "{stressed}",\n}};\n', 1)
open(p,'w',encoding='utf-8').write(s)
print('done')