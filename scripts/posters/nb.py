import segno, io
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import os
FD=os.path.join(os.path.dirname(os.path.abspath(__file__)),"fonts")+"/"
for n,f in [("OS","OpenSans_400Regular.ttf"),("OSB","OpenSans_700Bold.ttf"),("OSI","OpenSans_400Regular_Italic.ttf"),("VR","VarelaRound.ttf")]:
    pdfmetrics.registerFont(TTFont(n,FD+f))
NAVY=colors.HexColor("#263A70");ORANGE=colors.HexColor("#E86833");TEAL=colors.HexColor("#1A8A7D");CREAM=colors.HexColor("#FDF0E9");PALE=colors.HexColor("#EEF1F8");INK=colors.HexColor("#222633");GREY=colors.HexColor("#8A8FA3")
W,H=A4
def qr(c,url,x,y,size,fg=NAVY):
    q=segno.make(url,error="m");m=[list(r) for r in q.matrix];n=len(m);b=2;cell=size/(n+2*b)
    c.setFillColor(colors.white);c.roundRect(x-6,y-6,size+12,size+12,6,stroke=0,fill=1);c.setFillColor(fg)
    for r in range(n):
        for k in range(n):
            if m[r][k]:c.rect(x+(k+b)*cell-0,y+size-(r+b+1)*cell,cell+.3,cell+.3,stroke=0,fill=1)
def poster(out,tag,title,sub,cards,legend,tip,example,qrurl,cta,footer_note,accent=ORANGE,band=NAVY,h1='How to choose',h2='Quick example',scan_text=None):
    c=canvas.Canvas(out,pagesize=A4);c.setTitle(title+" - The Practise Ground");c.setAuthor("The Practise Ground")
    # header
    c.setFillColor(band);c.rect(0,H-160,W,160,stroke=0,fill=1)
    c.setFillColor(accent);c.rect(0,H-166,W,6,stroke=0,fill=1)
    c.setFont("VR",13);c.setFillColor(colors.white);c.drawString(40,H-38,"The Practise Ground")
    tw=c.stringWidth(tag,"OSB",11)+26;c.setFillColor(accent);c.roundRect(W-40-tw,H-48,tw,24,12,stroke=0,fill=1);c.setFillColor(colors.white);c.setFont("OSB",11);c.drawCentredString(W-40-tw/2,H-40,tag)
    tfs=44
    while c.stringWidth(title,"VR",tfs)>W-80 and tfs>24:tfs-=1
    c.setFont("VR",tfs);c.drawString(40,H-100,title)
    c.setFont("OS",16);c.setFillColor(colors.HexColor("#C9D2EA"));c.drawString(40,H-130,sub)
    # cards
    y=H-186;ch=74
    for i,(big,label,hint) in enumerate(cards):
        yy=y-i*(ch+10)-ch
        c.setFillColor(PALE);c.roundRect(40,yy,W-80,ch,14,stroke=0,fill=1)
        c.setFillColor(accent);c.roundRect(40,yy,10,ch,5,stroke=0,fill=1)
        c.setFillColor(accent);c.circle(84,yy+ch/2,18,stroke=0,fill=1);c.setFillColor(colors.white);c.setFont("VR",22);c.drawCentredString(84,yy+ch/2-7,str(i+1))
        fs=32
        while c.stringWidth(big,"OSB",fs)>W-80-124-14+40 and fs>16:fs-=1
        c.setFillColor(NAVY);c.setFont("OSB",fs);c.drawString(124,yy+ch/2+4,big)
        c.setFont("OSB",12);c.setFillColor(TEAL);c.drawString(124,yy+20,label)
        c.setFont("OS",11.5);c.setFillColor(INK);c.drawString(124,yy+7,hint)
    ybase=y-len(cards)*(ch+10)
    if legend:
        c.setFillColor(CREAM);c.roundRect(40,ybase-62,W-80,56,12,stroke=0,fill=1)
        cw=(W-80)/len(legend)
        for i,(s,d,u) in enumerate(legend):
            cx=40+cw*i+cw/2
            c.setFillColor(accent);c.setFont("OSB",24);c.drawCentredString(cx,ybase-34,s)
            c.setFillColor(INK);c.setFont("OSB",9.5);c.drawCentredString(cx,ybase-47,d);c.setFont("OS",9);c.setFillColor(GREY);c.drawCentredString(cx,ybase-58,u)
    else:
        ybase=ybase+30
    from reportlab.lib.utils import simpleSplit
    yt=ybase-86;colw=(W-80-24)/2
    def block(x,head,lines,col):
        c.setFillColor(col);c.setFont("VR",15 if not legend else 14);c.drawString(x,yt,head);fz=10.5 if legend else 12.5;c.setFont("OS",fz);c.setFillColor(INK);yy=yt-20
        for t in lines:
            for ln in simpleSplit(t,"OS",fz,colw):
                c.drawString(x,yy,ln);yy-=fz+4
            yy-=4
    block(40,h1,tip,NAVY);block(40+colw+24,h2,example,NAVY)
    # footer
    c.setFillColor(band);c.rect(0,0,W,112,stroke=0,fill=1);c.setFillColor(accent);c.rect(0,112,W,5,stroke=0,fill=1)
    qr(c,qrurl,W-40-82,16,82)
    import re as _re
    _m=_re.match(r"Practise (.*?), free",cta);_what=_m.group(1) if _m else cta
    _note=footer_note.replace("Free to print and display in classrooms.","Free for every class. Print and display it anywhere.")
    c.setFillColor(colors.white);c.setFont("VR",21);c.drawString(40,80,"Think you've got it? Test yourself.")
    c.setFont("OS",13);c.setFillColor(colors.HexColor("#C9D2EA"));c.drawString(40,58,scan_text or ("Scan for a free "+_what+" quiz."))
    c.setFont("OSB",14);c.setFillColor(accent);c.drawString(40,36,"thepractiseground.in")
    c.setFont("OS",9);c.setFillColor(colors.HexColor("#9FAAD0"));c.drawString(40,16,_note)
    c.showPage();c.save()
def _demo():
    poster("physics-equations-of-motion-poster.pdf","Class 11 Physics","Equations of Motion","Constant acceleration in a straight line",
     [("v  =  u + at","Use when displacement (s) is missing","Velocity after time t"),
      ("s  =  ut + ½at²","Use when final velocity (v) is missing","Displacement after time t"),
      ("v²  =  u² + 2as","Use when time (t) is missing","Velocity from displacement, no time needed"),
      ("s  =  ½(u + v)t","Use when acceleration (a) is missing","Displacement from average velocity")],
     [("s","displacement","metre (m)"),("u","initial velocity","m/s"),("v","final velocity","m/s"),("a","acceleration","m/s²"),("t","time","second (s)")],
     ["1. Write down the three values you know.","2. Spot the variable that is neither given nor asked for.","3. Use the equation that does not contain it."],
     ["A car starts from rest and accelerates at 2 m/s² for 5 s.","v = u + at = 0 + 2 × 5 = 10 m/s","s = ut + ½at² = 0 + ½ × 2 × 25 = 25 m"],
     "https://www.thepractiseground.in/quiz/physics/11?utm_source=noticeboard&utm_medium=poster&utm_campaign=physics-eom",
     "Practise Class 11 Physics, free","Free to print and display in classrooms. Valid for constant acceleration only.")
