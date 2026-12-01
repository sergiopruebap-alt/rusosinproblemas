import re
from collections import Counter
# extract cap 6-7 first
import subprocess, os
# just process cap 6
lines=open('extract/flashcard_draft/doroga2-cap006.txt',encoding='utf-8').read().splitlines()
skip={'и','в','на','с','по','к','у','о','а','но','или','что','как','это','он','она','они','мы','вы','я','ты','не','ни','же','бы','ли','то','из','от','до','за','при','для','без','над','под','об','про','это','так','там','тут','где','когда','кто','что','был','была','было','были','есть','быть','очень','мой','моя','мое','мои','твой','твоя','наш','наша','ваш','ваша','его','её','их','свой','своя','свои'}
def is_drill(l):
    return l.count('-')>=2 or bool(re.search(r'[A-Za-z0-9]',l))
c=Counter()
for l in lines:
    if is_drill(l.strip()): continue
    for m in re.finditer(r'[А-Яа-яЁё]+', l):
        w=m.group(0).lower()
        if len(w)>2 and w not in skip:
            c[w]+=1
with open('extract/topwords6.txt','w',encoding='utf-8') as f:
    for w,n in c.most_common(20):
        f.write(f'{n} {w}\n')
print('done')