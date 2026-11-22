from nb import *
U="https://www.thepractiseground.in/%s?utm_source=noticeboard&utm_medium=poster&utm_campaign=%s"
FN="Free to print and display in classrooms."
P=[]
def add(slug,**k):P.append((slug,k))
add("physics-work-energy-power-poster",tag="Class 11 Physics",title="Work, Energy & Power",sub="The three ideas behind every mechanics problem",
 cards=[("W  =  F d cosθ","Work done by a force","θ is the angle between the force and the displacement"),("KE  =  ½mv²","Kinetic energy","Energy of a body because of its motion"),("PE  =  mgh","Gravitational potential energy","Energy of a body because of its height"),("P  =  W / t","Power","Rate of doing work (watt, W = J/s)")],
 legend=[("W","work","joule (J)"),("m","mass","kg"),("v","speed","m/s"),("h","height","metre (m)"),("P","power","watt (W)")],
 tip=["Work-energy theorem: net work done equals the change in kinetic energy.","With only gravity acting, KE + PE stays constant."],
 example=["A 2 kg ball is lifted 5 m (g = 10 m/s²).","PE = mgh = 2 × 10 × 5 = 100 J"],
 qr=("quiz/physics/11","physics-wep"),cta="Practise Class 11 Physics, free",note=FN,h1="Key ideas",h2="Quick example")
add("physics-projectile-motion-poster",tag="Class 11 Physics",title="Projectile Motion",sub="Launch speed u at angle θ to the horizontal",
 cards=[("R  =  u² sin2θ / g","Horizontal range","Maximum range at θ = 45° on level ground"),("H  =  u² sin²θ / 2g","Maximum height","Reached when the vertical velocity is zero"),("T  =  2u sinθ / g","Time of flight","Time from launch to landing on level ground"),("ux = u cosθ    uy = u sinθ","Velocity components","ux stays constant; uy changes because of gravity")],
 legend=[("u","launch speed","m/s"),("θ","launch angle","degrees"),("g","gravity","9.8 m/s²"),("R","range","metre (m)"),("H","max height","metre (m)")],
 tip=["Horizontal motion: constant velocity.","Vertical motion: free fall with acceleration g downward."],
 example=["u = 20 m/s, θ = 30°, g = 10 m/s²","T = 2 × 20 × 0.5 / 10 = 2 s","H = 400 × 0.25 / 20 = 5 m"],
 qr=("quiz/physics/11","physics-projectile"),cta="Practise Class 11 Physics, free",note=FN,h1="Two motions in one",h2="Quick example")
add("physics-ray-optics-poster",tag="Class 10-12 Physics",title="Ray Optics Formulas",sub="Mirrors and lenses with the Cartesian sign convention",
 cards=[("1/v  +  1/u  =  1/f","Mirror formula","Focal length f = R/2 (R = radius of curvature)"),("1/v  −  1/u  =  1/f","Lens formula","Thin lens, same sign convention"),("m  =  −v / u","Magnification (mirror)","For a lens, m = v / u. Negative m means a real, inverted image"),("P  =  1/f","Power of a lens","f in metres gives power in dioptre (D)")],
 legend=[("u","object distance","cm or m"),("v","image distance","cm or m"),("f","focal length","cm or m"),("m","magnification","no unit"),("P","power","dioptre (D)")],
 tip=["Measure distances from the pole or optical centre. Distances against the incident light are negative.","Concave mirror: f is negative. Convex lens: f is positive."],
 example=["Concave mirror, f = −10 cm, u = −30 cm","1/v = 1/f − 1/u = −1/10 + 1/30","v = −15 cm and m = −0.5: real, inverted, smaller"],
 qr=("quiz/physics/12","physics-optics"),cta="Practise Physics, free",note=FN,h1="Sign convention",h2="Quick example")
add("chemistry-functional-groups-poster",tag="Class 11-12 Chemistry",title="Organic Functional Groups",sub="Spot the group, name the compound",
 cards=[("–OH","Alcohol (suffix -ol)","Ethanol: CH₃CH₂OH"),("–CHO","Aldehyde (suffix -al)","Ethanal: CH₃CHO"),(">C=O","Ketone (suffix -one)","Propanone: CH₃COCH₃"),("–COOH","Carboxylic acid (suffix -oic acid)","Ethanoic acid: CH₃COOH")],
 legend=None,
 tip=["Amine: –NH₂, as in methanamine CH₃NH₂.","Ester: –COO–, as in ethyl ethanoate.","Halide: –X, as in chloromethane CH₃Cl."],
 example=["The functional group decides how a compound reacts.","Alcohols and carboxylic acids form esters.","Aldehydes oxidise easily to carboxylic acids."],
 qr=("quiz/chemistry/12","chem-groups"),cta="Practise Chemistry, free",note=FN,h1="Other groups",h2="Why it matters")
add("chemistry-types-of-reactions-poster",tag="Class 9-10 Chemistry",title="Types of Chemical Reactions",sub="Four patterns you will meet again and again",
 cards=[("Combination","Two or more substances form one product","2Mg + O₂ forms 2MgO"),("Decomposition","One substance breaks into simpler ones","2H₂O forms 2H₂ + O₂ (electrolysis)"),("Displacement","A more reactive element replaces a less reactive one","Fe + CuSO₄ forms FeSO₄ + Cu"),("Double displacement","Two compounds swap their partners","NaCl + AgNO₃ forms AgCl + NaNO₃")],
 legend=None,
 tip=["Always balance the equation: the same number of each atom on both sides.","Exothermic reactions release heat. Endothermic reactions absorb it."],
 example=["Unbalanced: H₂ + O₂ forms H₂O","Balanced: 2H₂ + O₂ forms 2H₂O","Count: 4 H and 2 O on each side"],
 qr=("quiz/science/10","chem-reactions"),cta="Practise Class 10 Science, free",note=FN,h1="Remember",h2="Balancing example")
add("chemistry-acids-bases-ph-poster",tag="Class 10-11 Chemistry",title="Acids, Bases & pH",sub="The pH scale and neutralisation",
 cards=[("pH  =  −log₁₀ [H⁺]","Definition of pH","[H⁺] is the hydrogen ion concentration in mol/L"),("pH  +  pOH  =  14","Water at 25 °C","Use it to find pH from pOH"),("Acid + Base  =  Salt + Water","Neutralisation","HCl + NaOH = NaCl + H₂O"),("pH < 7 acid  |  7 neutral  |  > 7 base","The pH scale","Lemon juice about 2, pure water 7, soap about 10")],
 legend=None,
 tip=["Each pH step is a tenfold change in [H⁺].","Strong acids and bases ionise fully; weak ones only partly."],
 example=["[H⁺] = 0.001 mol/L","pH = −log₁₀ (0.001) = 3","The solution is acidic."],
 qr=("quiz/science/10","chem-ph"),cta="Practise Class 10 Science, free",note=FN,h1="Remember",h2="Quick example")
add("maths-differentiation-rules-poster",tag="Class 11-12 Maths",title="Differentiation Rules",sub="Four rules and the standard derivatives",
 cards=[("d/dx (xⁿ)  =  n x^(n−1)","Power rule","Bring the power down, reduce it by 1"),("d/dx (uv)  =  u v′ + v u′","Product rule","Derivative of a product of two functions"),("d/dx (u/v)  =  (v u′ − u v′) / v²","Quotient rule","Derivative of a ratio of two functions"),("dy/dx  =  dy/du × du/dx","Chain rule","Differentiate the outer function, then the inner")],
 legend=None,
 tip=["d/dx (sin x) = cos x","d/dx (cos x) = −sin x","d/dx (e^x) = e^x    d/dx (ln x) = 1/x"],
 example=["y = x³ + 2x gives dy/dx = 3x² + 2","y = (3x + 1)² gives dy/dx = 2(3x + 1) × 3 = 6(3x + 1)"],
 qr=("quiz/maths/12","maths-diff"),cta="Practise Maths, free",note=FN,h1="Standard results",h2="Quick examples")
add("maths-integration-formulas-poster",tag="Class 12 Maths",title="Integration Formulas",sub="Standard integrals every Class 12 student needs",
 cards=[("∫ xⁿ dx  =  xⁿ⁺¹ / (n+1) + C","Power rule (n ≠ −1)","Add 1 to the power, divide by the new power"),("∫ (1/x) dx  =  ln|x| + C","Reciprocal","The special case n = −1"),("∫ e^x dx  =  e^x + C","Exponential","Unchanged by integration"),("∫ sin x dx  =  −cos x + C","Sine","Also ∫ cos x dx = sin x + C")],
 legend=None,
 tip=["∫ sec²x dx = tan x + C","Parts: ∫ u dv = uv − ∫ v du","Never forget + C for an indefinite integral."],
 example=["∫ (3x² + 2) dx = x³ + 2x + C","Definite: ∫ from 0 to 2 of x dx = [x²/2] = 2"],
 qr=("quiz/maths/12","maths-integration"),cta="Practise Class 12 Maths, free",note=FN,h1="More results",h2="Quick examples")
add("maths-trig-identities-poster",tag="Class 10-11 Maths",title="Trigonometric Identities",sub="The identities behind most trig proofs",
 cards=[("sin²θ + cos²θ  =  1","Fundamental identity","Also sin²θ = 1 − cos²θ and cos²θ = 1 − sin²θ"),("1 + tan²θ  =  sec²θ","Tangent and secant","Divide the fundamental identity by cos²θ"),("1 + cot²θ  =  cosec²θ","Cotangent and cosecant","Divide the fundamental identity by sin²θ"),("sin(A + B)  =  sin A cos B + cos A sin B","Sum formula (Class 11)","cos(A + B) = cos A cos B − sin A sin B")],
 legend=None,
 tip=["tan θ = sin θ / cos θ","sin(90° − θ) = cos θ","Reduce everything to sin and cos when stuck."],
 example=["If sin θ = 3/5 and θ is acute:","cos²θ = 1 − 9/25 = 16/25, so cos θ = 4/5","tan θ = 3/4"],
 qr=("quiz/maths/10","maths-trig-identities"),cta="Practise Maths, free",note=FN,h1="Also remember",h2="Quick example")
add("english-parts-of-speech-poster",tag="Class 6-8 English",title="Parts of Speech",sub="The eight word types",
 cards=[("Noun","Names a person, place, thing or idea","teacher, Delhi, happiness"),("Pronoun","Takes the place of a noun","she, they, it, us"),("Verb","Shows an action or a state","run, is, think"),("Adjective","Describes a noun","tall, blue, three")],
 legend=None,
 tip=["Adverb: how, when or where (quickly, today).","Preposition: position or link (in, on, under).","Conjunction: joins (and, but, because).","Interjection: sudden feeling (Wow! Oops!)."],
 example=["The tall teacher quickly read the book.","tall = adjective, teacher = noun","quickly = adverb, read = verb"],
 qr=("quiz/6","english-pos"),cta="Practise English, free",note=FN,h1="The other four",h2="Spot them")
add("english-direct-indirect-speech-poster",tag="Class 8-10 English",title="Direct & Indirect Speech",sub="Report what someone said",
 cards=[("said that","Statements","Direct: “I am tired.”  Indirect: She said that she was tired."),("asked if / whether","Yes/no questions","Direct: “Are you ready?”  Indirect: He asked if I was ready."),("told / ordered … to","Commands and requests","Direct: “Close the door.”  Indirect: She told me to close the door."),("Back-shift","Tenses move one step back","am/is: was  |  will: would  |  can: could  |  has: had")],
 legend=None,
 tip=["Pronouns change: I becomes he or she.","Time words change: today becomes that day, tomorrow becomes the next day."],
 example=["Direct: He said, “I will call you tomorrow.”","Indirect: He said that he would call me the next day."],
 qr=("quiz/9","english-speech"),cta="Practise English, free",note=FN,h1="Also change",h2="Try it")
add("english-subject-verb-agreement-poster",tag="Class 8-10 English",title="Subject-Verb Agreement",sub="Make the verb match the subject",
 cards=[("Singular  +  singular verb","One person or thing","The boy runs fast."),("Plural  +  plural verb","More than one","The boys run fast."),("each / everyone / neither","Always singular","Each of the girls is ready."),("A and B  /  A or B","And is plural; or uses the nearer subject","Tom and Ria are here. Tom or Ria is here.")],
 legend=None,
 tip=["Ignore words between the subject and the verb.","The box of chocolates is on the table (the box, not the chocolates)."],
 example=["Wrong: The books is on the desk.","Right: The books are on the desk.","Wrong: Neither of them are late. Right: Neither of them is late."],
 qr=("quiz/9","english-sva"),cta="Practise English, free",note=FN,h1="Watch out",h2="Fix it")
add("maths-area-perimeter-poster",tag="Class 6-8 Maths",title="Area & Perimeter",sub="Four shapes you must know",
 cards=[("A  =  l × w","Rectangle area","Perimeter = 2(l + w)"),("A  =  s²","Square area","Perimeter = 4s"),("A  =  ½ × b × h","Triangle area","Perimeter = sum of the three sides"),("A  =  πr²","Circle area","Circumference = 2πr")],
 legend=[("l, w","length, width","cm or m"),("s","side","cm or m"),("b, h","base, height","cm or m"),("r","radius","cm or m"),("π","pi","22/7 or 3.14")],
 tip=["Area is in square units (cm²). Perimeter is a length (cm).","Use the same unit for every length."],
 example=["A rectangle is 8 cm by 5 cm.","Area = 8 × 5 = 40 cm²","Perimeter = 2(8 + 5) = 26 cm"],
 qr=("quiz/maths/7","maths-area"),cta="Practise Maths, free",note=FN,h1="Remember",h2="Quick example")
add("english-tenses-chart-poster",tag="Class 6-8 English",title="Tenses at a Glance",sub="Four tenses, one example sentence each",
 cards=[("V1  /  V1 + s","Simple present: habits and facts","She plays cricket every day."),("V2","Simple past: finished actions","She played cricket yesterday."),("will  +  V1","Simple future: what has not happened yet","She will play cricket tomorrow."),("has / have  +  V3","Present perfect: done, with a link to now","She has played cricket today.")],
 legend=None,
 tip=["V1 = base form, V2 = past form, V3 = past participle.","Example: go, went, gone."],
 example=["Present: I eat.   Past: I ate.","Future: I will eat.","Perfect: I have eaten."],
 qr=("quiz/7","english-tenses"),cta="Practise English, free",note=FN,h1="Three forms",h2="Quick example")
add("maths-integers-rules-poster",tag="Class 7 Maths",title="Rules for Integers",sub="Signs made simple",
 cards=[("(−)  ×  (−)  =  (+)","Two negatives multiply to a positive","(−3) × (−4) = 12"),("(+)  ×  (−)  =  (−)","Different signs give a negative","5 × (−2) = −10"),("a − b  =  a + (−b)","Subtracting means adding the opposite","7 − (−3) = 7 + 3 = 10"),("(−)  ÷  (−)  =  (+)","Division follows the same sign rules","(−12) ÷ (−3) = 4")],
 legend=None,
 tip=["Same signs: add and keep the sign.","Different signs: subtract and keep the sign of the bigger number."],
 example=["(−8) + 5 = −3","(−4) × (−6) = 24","9 − (−2) = 11"],
 qr=("quiz/maths/7","maths-integers"),cta="Practise Maths, free",note=FN,h1="Adding",h2="Quick examples")
add("science-motion-density-pressure-poster",tag="Class 8-9 Science",title="Motion, Density & Pressure",sub="Four formulas from your physics chapters",
 cards=[("v  =  d / t","Speed","Distance divided by time (m/s or km/h)"),("ρ  =  m / V","Density","Mass per unit volume (kg/m³ or g/cm³)"),("P  =  F / A","Pressure","Force per unit area (pascal, Pa)"),("W  =  F × d","Work done","Force × distance moved along the force (joule, J)")],
 legend=[("d","distance","metre (m)"),("t","time","second (s)"),("m","mass","kg"),("F","force","newton (N)"),("A","area","m²")],
 tip=["Speed has only size. Velocity has size and direction.","The same force on a smaller area gives more pressure."],
 example=["A car travels 150 km in 3 hours.","Speed = 150 / 3 = 50 km/h"],
 qr=("quiz/science/8","science-motion"),cta="Practise Class 8 Science, free",note=FN,h1="Remember",h2="Quick example")
if __name__=="__main__":
    for slug,k in P:
        qp,camp=k.pop("qr");k["qrurl"]=U%(qp,camp);k["footer_note"]=k.pop("note");poster(slug+".pdf",**k)
    print(len(P),"built")
