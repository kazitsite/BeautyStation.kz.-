# Превращает ссылки-страницы ibb.co в прямые ссылки на фото. Запуск: python resolve_photos.py
import re,urllib.request
from concurrent.futures import ThreadPoolExecutor
s=open('products.js',encoding='utf-8').read()
links=set(re.findall(r'"(https://ibb\.co(?:\.com)?/\w+)"',s))
def get(u):
    try:
        h=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read().decode('utf-8','ignore')
        return u,re.search(r'property="og:image" content="([^"]+)"',h).group(1)
    except Exception: return u,None
bad=0
for u,d in ThreadPoolExecutor(5).map(get,links):
    if d: s=s.replace('"'+u+'"','"'+d+'"')
    else: bad+=1;print('не удалось:',u)
open('products.js','w',encoding='utf-8').write(s)
print('готово',len(links)-bad,'из',len(links))
