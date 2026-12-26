"""Sürüm 21 · Yeni sayfalar HTML → PDF (WeasyPrint) ve eski kitapçıkla birleştirme (PyMuPDF). Tarayıcı gerekmez.
python3 pdf-uret.py yaz <klasör>                  : klasördeki bütün .html → .pdf
python3 pdf-uret.py birlestir <klasör> <eskiPdf>  : eski 6 sayfa (içeriği aynen; yalnız kapaktaki liste ve sayfa sayısı) + 7-8 → ../../../pdf
Donuk dersler (okula gönderilmiş) donuk.json'dan okunur ve ASLA yazılmaz."""
import sys,os,glob,json
from concurrent.futures import ProcessPoolExecutor
D=os.path.dirname(os.path.abspath(__file__));KOK=os.path.join(D,'..','..','..');FD=os.path.join(D,'..','fonts','tam')
BALOO,NUN=os.path.join(FD,'Baloo2_800ExtraBold.ttf'),os.path.join(FD,'Nunito_700Bold.ttf')
def yaz(p):
    import weasyprint,logging;logging.getLogger('weasyprint').setLevel(logging.ERROR)
    d=weasyprint.HTML(p).render();d.write_pdf(p[:-5]+'.pdf');return os.path.basename(p),len(d.pages)
def serit(kl,L,w,h):
    """kapaktaki 7 kutuluk sayfa listesi"""
    import weasyprint,logging;logging.getLogger('weasyprint').setLevel(logging.ERROR)
    g=5.2;b=(w-6*g)/7
    k=''.join(f'<div style="position:absolute;left:{i*(b+g):.2f}pt;top:0;width:{b:.2f}pt;height:{h}pt;box-sizing:border-box;border:1.2pt solid {"#e2e8f0" if i<5 else ("#fb923c" if i==5 else "#38bdf8")};border-radius:9pt;text-align:center;background:{"#fff" if i<5 else ("#fff7ed" if i==5 else "#f0f9ff")};padding:2pt 2pt 0"><div style="font-size:7pt;color:#94a3b8;line-height:1.15">Sayfa {i+2}</div><div style="font-size:12.5pt;line-height:1.3">{e}</div><b style="display:block;font-family:Baloo 2;font-weight:800;font-size:{8.6 if len(t)<=14 else 7.7}pt;line-height:1.05">{t}</b>{"" if len(t)>14 else f"""<div style="font-size:6.6pt;color:#64748b;line-height:1.1">{a}</div>"""}</div>' for i,(e,t,a) in enumerate(L))
    css=open(os.path.join(D,'..','stil-ek.css'),encoding='utf-8').read().split('@page')[0]
    return weasyprint.HTML(string=f'<html><head><meta charset="utf-8"><style>{css}@page{{size:{w}pt {h}pt;margin:0}}body{{margin:0;font-family:Nunito;font-weight:700;color:#0f172a}}</style></head><body>{k}</body></html>',base_url=os.path.join(D,'..')+'/').write_pdf()
def birles(a):
    import pymupdf
    kl,eski,okul,n,L=a;nn=f'{n:02d}';d=pymupdf.open(f'{eski}/{okul}-hafta-{nn}.pdf');assert len(d)==6
    R=pymupdf.Rect;T=8
    def sil(p,rs):
        for r in rs:p.add_redact_annot(r,fill=False)
        p.apply_redactions(images=0,graphics=0,text=0)
    F=pymupdf.Font(fontfile=NUN);orta=lambda p,x,y,t,s,c:p.insert_text((x-F.text_length(t,s)/2,y),t,fontsize=s,fontfile=NUN,fontname='nun',color=c)
    p=d[0];kut=sorted([x['rect'] for x in p.get_drawings() if 100<x['rect'].width<110 and 45<x['rect'].height<75 and x['rect'].y0>420],key=lambda r:r.x0)[:5];assert len(kut)==5,(okul,n,len(kut))
    al=R(kut[0].x0,kut[0].y0,kut[4].x1,kut[0].y1);yl=p.search_for('★★★★★')[0]
    sp=[s for b in p.get_text('dict')['blocks'] for l in b.get('lines',[]) for s in l['spans'] if s['text'].rstrip().endswith('6 sayfa')][0]
    b=sp['bbox'];alti=R(b[2]-32.19,b[1],b[2],b[3])
    alti1=R(alti.x0,alti.y0+3,alti.x0+sp['size']*.6,alti.y1-3)
    ic=lambda r:R(r.x0+1,r.y0+4,r.x1-1,r.y1-4)
    sil(p,[al,alti1,ic(yl)])
    p.draw_rect(R(al.x0-1.5,al.y0-1.5,al.x1+1.5,al.y1+1.5),color=None,fill=(1,1,1))
    f=pymupdf.open('pdf',serit(kl,L,round(al.width,1),round(al.height,1)));p.show_pdf_page(al,f,0)
    p.insert_text((alti.x0,sp['origin'][1]),'8',fontsize=sp['size'],fontfile=NUN,fontname='nun',color=(1,1,1))
    import math
    for i in range(7):
        cx=yl.x0+10+i*18.4;cy=(yl.y0+yl.y1)/2;P=[(cx+(8 if j%2==0 else 3.5)*math.sin(j*math.pi/5),cy-(8 if j%2==0 else 3.5)*math.cos(j*math.pi/5)) for j in range(10)]
        p.draw_polyline(P,closePath=True,color=(.706,.325,.035),fill=(.992,.902,.541),width=.7)
    orta(p,410,828.6,'Sayfa 1 / 8',8.4,(.28,.33,.41))
    for i in range(1,6):
        p=d[i];h=[s for b in p.get_text('dict')['blocks'] for l in b.get('lines',[]) for s in l['spans'] if s['bbox'][1]<70 and s['bbox'][0]>480]
        s6=[s for s in h if s['text'].strip()=='/6'];assert len(s6)==1,(okul,n,i,[s['text'] for s in h]);s=s6[0]
        b=R(s['bbox']);sil(p,[R(b.x0+.4,b.y0+3,b.x1,b.y1-3)]);p.insert_text(s['origin'],'/8',fontsize=s['size'],fontfile=BALOO,fontname='bal',color=(.58,.64,.72))
        orta(p,508.5,38.5,'Sayfa',7.4,(.39,.45,.55))
    e=pymupdf.open(f'{kl}/{okul}-{nn}-ek.pdf');assert len(e)==2;d.insert_pdf(e);assert len(d)==T
    d.set_metadata({'title':d.metadata['title'],'author':'Barış Öğretmen'})
    d.subset_fonts();c=f'{KOK}/pdf/{okul}-hafta-{nn}.pdf';d.save(c,garbage=4,deflate=True,use_objstms=1)
    d=pymupdf.open(c);o=f'{KOK}/pdf/onizleme/s21';os.makedirs(o,exist_ok=True)
    for i in range(T):
        if i and okul!='genel':continue
        d[i].get_pixmap(dpi=84).pil_save(f'{o}/{okul}-{nn}-1.jpg' if i==0 else f'{o}/konu-{nn}-{i+1}.jpg',quality=68,optimize=True)
    return okul,n,os.path.getsize(c)
if __name__=='__main__':
    kl=sys.argv[2]
    if sys.argv[1]=='yaz':
        L=sorted(glob.glob(kl+'/*.html'))
        with ProcessPoolExecutor() as e: R=list(e.map(yaz,L))
        from collections import Counter;print(Counter(n for _,n in R))
    else:
        S=json.load(open(kl+'/sayfalar.json'));DON=json.load(open(D+'/donuk.json'));sec=sys.argv[4].split(',') if len(sys.argv)>4 else None
        L=[(kl,sys.argv[3],o,n,S[str(n)]) for n in range(1,39) for o in ('tugcem','melisa','ornek','genel') if n not in DON.get(o,[]) and (not sec or f'{o}-{n}' in sec)]
        with ProcessPoolExecutor() as e: R=list(e.map(birles,L))
        print(len(R),'kitapçık',round(sum(r[2] for r in R)/1e6,1),'MB')
