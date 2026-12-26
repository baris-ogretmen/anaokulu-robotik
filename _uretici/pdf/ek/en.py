"""Yönergeler tek satıra sığıyor mu? (stdin: JSON [[ad,yonerge,beceri],...])"""
import sys,json
from PIL import ImageFont
F='../fonts/tam/Nunito_900Black.ttf';a=ImageFont.truetype(F,330);b=ImageFont.truetype('../fonts/tam/Nunito_700Bold.ttf',250);n=0
for ad,y,c in json.load(sys.stdin):
    w=a.getlength(y)/100;q=196-14-1.1-5.2-2-(b.getlength(c)/100+3.9)
    if w>q-.5:n+=1;print(ad,round(w-q,1),y)
print('uzun',n)
