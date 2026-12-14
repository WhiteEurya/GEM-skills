"""Build a 1080p overview from original observations and existing robot clips."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import subprocess,math,json
R=Path(__file__).resolve().parents[1];W,H=1920,1080
work=R/'public/video-source';work.mkdir(exist_ok=True)
font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def txt(im,xy,s,size=35,color='#182d35',heavy=False):
 ImageDraw.Draw(im).text(xy,s,font=ImageFont.truetype(bold if heavy else font,size),fill=color)
def card(k,title,sub):
 im=Image.new('RGB',(W,H),'#fbfcfa');txt(im,(85,55),'SkillGEM  /  '+k,25,'#00858b',True);txt(im,(85,112),title,56,heavy=True);txt(im,(85,194),sub,29,'#596970');return im
def photo(im,p,box):
 a=Image.open(p).convert('RGB');a.thumbnail((box[2],box[3]),Image.Resampling.LANCZOS);im.paste(a,(box[0]+(box[2]-a.width)//2,box[1]+(box[3]-a.height)//2))
def save(im,name):p=work/(name+'.png');im.save(p);return p
def enc_still(p,dur,n):
 out=work/f'{n:02d}.mp4';subprocess.run(['ffmpeg','-v','error','-y','-loop','1','-i',str(p),'-t',str(dur),'-r','30','-c:v','libx264','-preset','fast','-crf','17','-pix_fmt','yuv420p','-threads','4',str(out)],check=True);return out
clips=[]
def shot(im,name,dur):clips.append(enc_still(save(im,name),dur,len(clips)))
e=R/'public/images/framework-evidence'
im=card('THE QUESTION','Can agents unfold a t-shirt?','A simple goal. A difficult physical interaction.');photo(im,e/'explore-R0059-before.jpg',(90,280,1100,630));txt(im,(1260,400),'Both sleeves out.',34,heavy=True);txt(im,(1260,465),'Body broadly spread.',30);txt(im,(1260,530),'No hidden folds.',30);shot(im,'01-question',5)
im=card('THE PROBLEM','No, zero-shot agents can get stuck.','Pulling a visible sleeve does not necessarily release the hidden body.');photo(im,e/'explore-R0059-before.jpg',(85,310,850,510));photo(im,e/'explore-R0059-after.jpg',(985,310,850,510));txt(im,(95,270),'BEFORE  /  “Pull the cuff outward.”',27,heavy=True);txt(im,(995,270),'AFTER  /  Sleeve extends; body folds remain.',27,heavy=True);txt(im,(90,870),'The robot still has not brought the folded lower body out.',38,'#bc6418',True);txt(im,(90,960),'Recorded interaction R0059 · one locally helpful action, an unresolved configuration.',24,'#596970');shot(im,'02-stuck',9)
# E353: use recorded image-side directions, not unverified anatomical labels.
for i,f in enumerate(['before.jpg','action.jpg','after.jpg']):
 im=card('KEY IDEA','Pull one side. Reveal the other.','An action can expose useful structure beyond its original intention.');photo(im,e/f,(70,290,1200,675));txt(im,(1310,340),'INTENT',25,'#2476b6',True);txt(im,(1310,395),'Pull the candidate',29);txt(im,(1310,440),'right cuff outward.',29);txt(im,(1310,540),'OBSERVED OUTCOME',25,'#00858b',True)
 if i==2:
  txt(im,(1310,595),'The sleeve-like region',29);txt(im,(1310,640),'on the left emerges.',29);d=ImageDraw.Draw(im);d.ellipse((70+490,290+255,70+680,290+385),outline='#ffb42b',width=7)
 else:txt(im,(1310,595),'Watch the opposite side.',27)
 txt(im,(90,1000),'E353 · '+['Before','Recorded action overlay','After'][i]+' · directions refer to the image; candidate cuff identity is not verified.',23,'#596970');shot(im,'03-key-'+str(i),[4,5,7][i])
im=card('FROM EFFECT TO SKILL','Keep effects that solve recurring difficulties.','SkillGEM turns recorded experience into reusable, structure-conditioned instructions.');
for j,(a,b) in enumerate([('Compare','Intention vs. observed outcome'),('Filter','Does it address a recurring failure?'),('Consolidate','When to use · how to act · when to stop')]):
 y=350+j*185;txt(im,(100,y),f'0{j+1}',52,'#00858b',True);txt(im,(250,y),a,43,heavy=True);txt(im,(250,y+65),b,34)
shot(im,'04-method',7)
# Real clips occupy a 1280x720 region; all headings are freshly rendered at 1080p.
skills=[('slide_top_layer_off_fold','Opposite-side unfolding','Move the visible layer to expose cloth underneath.'),('move_back_to_center','Make space, then continue','Reposition the garment before the next unfolding pull.'),('reflect_flap_across_fold','Open a folded flap','The upper layer opens and the visible body widens.'),('extend_crumpled_sleeve','Bring the cuff outside the body','The sleeve extends beyond the body outline.')]
for name,title,sub in skills:
 im=card('REUSABLE SKILLS',title,sub);txt(im,(1420,390),'BEFORE',27,'#00858b',True);txt(im,(1420,700),'AFTER',27,'#00858b',True)
 video=R/'public/videos/revised-skills'/f'{name}.mp4';duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(video)]))
 for t,y in [(0.05,440),(duration-.15,750)]:
  p=work/f'{name}-{y}.jpg';subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',str(video),'-frames:v','1',str(p)],check=True);photo(im,p,(1400,y,450,254))
 txt(im,(90,1015),'Recorded execution · see the project page for clip sources and playback speed.',22,'#596970');bg=save(im,'skill-'+name);out=work/f'{len(clips):02d}.mp4'
 subprocess.run(['ffmpeg','-v','error','-y','-loop','1','-i',str(bg),'-i',str(video),'-filter_complex','[1:v]scale=1280:720[v];[0:v][v]overlay=75:280:shortest=1[out]','-map','[out]','-an','-r','30','-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p','-threads','4',str(out)],check=True);clips.append(out)
import cairosvg
cairosvg.svg2png(url=str(R/'public/images/results-bars.svg'),write_to=str(work/'results-bars.png'),output_width=1760)
im=card('GENERALIZATION','Acquired on one t-shirt. Tested on seven unseen ones.','The library is frozen before deployment. The base agent is unchanged.');photo(im,work/'results-bars.png',(80,290,1760,650));txt(im,(90,970),'98 / 105 successes (93.3%) with SkillGEM  ·  55 / 105 (52.4%) for the Base Agent',32,'#00858b',True);shot(im,'06-results',8)
listing=work/'concat.txt';listing.write_text(''.join("file '"+str(p)+"'\n" for p in clips));out=R/'public/videos/SkillGEM_overview_1080p.mp4';subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(listing),'-c','copy','-movflags','+faststart',str(out)],check=True)
Image.open(work/'01-question.png').save(R/'public/images/SkillGEM_overview_1080p.jpg',quality=95)
print(out,flush=True)
