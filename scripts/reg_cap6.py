# register
p='src/lib/flashcard-draft/index.ts'
s=open(p,encoding='utf-8').read()
if 'import { LECTURA_DRAFT_A2_D2C006 }' not in s:
    s=s.replace('import { LECTURA_DRAFT_A2_D2C005 } from "./vocab-a2-doroga2-cap005";\n','import { LECTURA_DRAFT_A2_D2C005 } from "./vocab-a2-doroga2-cap005";\nimport { LECTURA_DRAFT_A2_D2C006 } from "./vocab-a2-doroga2-cap006";\n')
    s=s.replace('  ...LECTURA_DRAFT_A2_D2C005,\n','  ...LECTURA_DRAFT_A2_D2C005,\n  ...LECTURA_DRAFT_A2_D2C006,\n')
    open(p,'w',encoding='utf-8').write(s)
    print('registered index')

# types
p='src/lib/flashcard-draft/types.ts'
s=open(p,encoding='utf-8').read()
if '"doroga2-cap006"' not in s:
    s=s.replace('  | "doroga2-cap005"\n','  | "doroga2-cap005"\n  | "doroga2-cap006"\n')
    open(p,'w',encoding='utf-8').write(s)
    print('types updated')

# utils SOURCE_LABEL
p='src/lib/flashcard-draft/utils.ts'
s=open(p,encoding='utf-8').read()
if '"doroga2-cap006"' not in s:
    s=s.replace('  "doroga2-cap005": "Д2.05",\n','  "doroga2-cap005": "Д2.05",\n  "doroga2-cap006": "Д2.06",\n')
    open(p,'w',encoding='utf-8').write(s)
    print('utils updated')

# stress: check missing
src=open('src/lib/flashcard-draft/stress.ts',encoding='utf-8').read()
for w in ['метро','площадь','храм','здание','красный']:
    if w not in src:
        print('MISSING stress:', w)