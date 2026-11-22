from nb import *
U="https://www.thepractiseground.in/%s?utm_source=noticeboard&utm_medium=poster&utm_campaign=%s"
FN="Free to print and display in classrooms."
P=[]
def add(slug,**k):P.append((slug,k))
add("physics-equations-of-motion-poster",tag="Class 11 Physics",title="Equations of Motion",sub="Constant acceleration in a straight line",
 cards=[("v  =  u + at","Use when displacement (s) is missing","Velocity after time t"),("s  =  ut + ½at²","Use when final velocity (v) is missing","Displacement after time t"),("v²  =  u² + 2as","Use when time (t) is missing","Velocity from displacement, no time needed"),("s  =  ½(u + v)t","Use when acceleration (a) is missing","Displacement from average velocity")],
 legend=[("s","displacement","metre (m)"),("u","initial velocity","m/s"),("v","final velocity","m/s"),("a","acceleration","m/s²"),("t","time","second (s)")],
 tip=["1. Write down the three values you know.","2. Spot the variable that is neither given nor asked for.","3. Use the equation that does not contain it."],
 example=["A car starts from rest and accelerates at 2 m/s² for 5 s.","v = u + at = 0 + 2 × 5 = 10 m/s","s = ut + ½at² = 0 + ½ × 2 × 25 = 25 m"],
 qr=("quiz/physics/11","physics-eom"),cta="Practise Class 11 Physics, free",note=FN+" Valid for constant acceleration only.")
add("physics-newtons-laws-force-poster",tag="Class 11 Physics",title="Newton's Laws & Force",sub="Force, momentum, weight and friction",
 cards=[("F  =  ma","Newton's 2nd law","Net force = mass × acceleration (newton, N)"),("p  =  mv","Linear momentum","Mass × velocity; force is the rate of change of momentum"),("W  =  mg","Weight","Force of gravity on a mass; g ≈ 9.8 m/s²"),("f  =  μN","Limiting friction","μ = coefficient of friction, N = normal reaction")],
 legend=[("F","force","newton (N)"),("m","mass","kg"),("a","acceleration","m/s²"),("p","momentum","kg·m/s"),("μ","friction coeff.","no unit")],
 tip=["1st law: a body stays at rest or in uniform motion unless a net force acts on it.","3rd law: every action has an equal and opposite reaction, on a different body."],
 example=["A 5 kg block is pushed by a net force of 20 N.","a = F / m = 20 / 5 = 4 m/s²"],
 qr=("quiz/physics/11","physics-newton"),cta="Practise Class 11 Physics, free",note=FN,h1="The three laws",h2="Quick example")
add("physics-ohms-law-electricity-poster",tag="Class 10-12 Physics",title="Ohm's Law & Circuits",sub="Current electricity essentials",
 cards=[("V  =  IR","Ohm's law","Potential difference = current × resistance"),("P  =  VI","Electric power","Also P = I²R and P = V²/R"),("R  =  R₁ + R₂","Resistors in series","Same current through each, voltages add"),("1/R  =  1/R₁ + 1/R₂","Resistors in parallel","Same voltage across each, currents add")],
 legend=[("V","potential diff.","volt (V)"),("I","current","ampere (A)"),("R","resistance","ohm (Ω)"),("P","power","watt (W)")],
 tip=["Series: total resistance is more than any single resistor.","Parallel: total resistance is less than the smallest resistor."],
 example=["A 12 V battery is connected across a 4 Ω resistor.","I = V / R = 12 / 4 = 3 A","P = VI = 12 × 3 = 36 W"],
 qr=("quiz/physics/12","physics-ohm"),cta="Practise Physics, free",note=FN,h1="Remember",h2="Quick example")
add("chemistry-mole-concept-poster",tag="Class 11 Chemistry",title="The Mole Concept",sub="The bridge between mass, particles and volume",
 cards=[("n  =  m / M","Moles from mass","m = given mass (g), M = molar mass (g/mol)"),("N  =  n × 6.022 × 10²³","Particles from moles","Avogadro's number: 6.022 × 10²³ particles per mole"),("V  =  n × 22.4 L","Gas volume at STP","1 mole of any ideal gas occupies 22.4 L at STP"),("C  =  n / V","Molarity (concentration)","Moles of solute per litre of solution (mol/L)")],
 legend=[("n","moles","mol"),("m","mass","g"),("M","molar mass","g/mol"),("V","volume","litre (L)"),("C","molarity","mol/L")],
 tip=["Convert everything to moles first: it links mass, particles and volume.","Check units: grams for mass, litres for volume."],
 example=["36 g of water (M = 18 g/mol)","n = 36 / 18 = 2 mol","Molecules = 2 × 6.022 × 10²³ = 1.204 × 10²⁴"],
 qr=("quiz/chemistry/11","chem-mole"),cta="Practise Class 11 Chemistry, free",note=FN,h1="Method",h2="Quick example")
add("chemistry-periodic-trends-poster",tag="Class 11 Chemistry",title="Periodic Trends",sub="How properties change across and down the table",
 cards=[("Atomic radius","Decreases across a period, increases down a group","More shells down a group; stronger pull across a period"),("Ionisation enthalpy","Increases across a period, decreases down a group","Small atoms hold their electrons more tightly"),("Electronegativity","Increases across a period, decreases down a group","Ability of an atom to attract bonding electrons"),("Metallic character","Decreases across a period, increases down a group","Opposite to the trend in ionisation enthalpy")],
 legend=None,
 tip=["Across a period: nuclear charge rises while the shells stay the same, so atoms shrink.","Down a group: extra shells shield the nucleus, so atoms grow and lose electrons easily."],
 example=["Most electronegative element: fluorine.","Noble gases have the highest ionisation enthalpy in their period."],
 qr=("quiz/chemistry/11","chem-trends"),cta="Practise Class 11 Chemistry, free",note=FN,h1="Why it happens",h2="Quick facts")
add("chemistry-gas-laws-poster",tag="Class 11 Chemistry",title="Gas Laws",sub="Pressure, volume, temperature and moles",
 cards=[("P₁V₁  =  P₂V₂","Boyle's law (temperature constant)","Pressure and volume are inversely proportional"),("V₁/T₁  =  V₂/T₂","Charles's law (pressure constant)","Volume is directly proportional to kelvin temperature"),("P₁/T₁  =  P₂/T₂","Gay-Lussac's law (volume constant)","Pressure is directly proportional to kelvin temperature"),("PV  =  nRT","Ideal gas equation","R = 8.314 J/(mol·K) = 0.0821 L·atm/(mol·K)")],
 legend=[("P","pressure","atm or Pa"),("V","volume","litre (L)"),("T","temperature","kelvin (K)"),("n","amount","mol"),("R","gas constant","see card 4")],
 tip=["Convert temperature to kelvin: K = °C + 273.","Use the same units on both sides of the equation."],
 example=["A gas occupies 3 L at 2 atm. The pressure rises to 6 atm at constant temperature.","V₂ = P₁V₁ / P₂ = 2 × 3 / 6 = 1 L"],
 qr=("quiz/chemistry/11","chem-gas"),cta="Practise Class 11 Chemistry, free",note=FN,h1="Remember",h2="Quick example")
add("maths-quadratic-equations-poster",tag="Class 10-11 Maths",title="Quadratic Equations",sub="Solve ax² + bx + c = 0",
 cards=[("ax² + bx + c  =  0","Standard form","a ≠ 0; solve for x"),("x  =  (−b ± √D) / 2a","Quadratic formula","where D = b² − 4ac"),("D  =  b² − 4ac","Discriminant","D > 0: two real roots   |   D = 0: one repeated root   |   D < 0: no real roots"),("α + β  =  −b/a        αβ  =  c/a","Sum and product of roots","A quick way to check your answers")],
 legend=[("a","coefficient of x²","a ≠ 0"),("b","coefficient of x",""),("c","constant term",""),("D","discriminant","b² − 4ac"),("x","root","solution")],
 tip=["Try factorising first. Use the formula when it will not factorise.","Find D first: it tells you what kind of roots to expect."],
 example=["x² − 5x + 6 = 0","D = 25 − 24 = 1","x = (5 ± 1) / 2 = 3 or 2"],
 qr=("quiz/maths/10","maths-quadratic"),cta="Practise Maths, free",note=FN,h1="Method",h2="Quick example")
add("maths-algebraic-identities-poster",tag="Class 8-10 Maths",title="Algebraic Identities",sub="Four identities that save time",
 cards=[("(a + b)²  =  a² + 2ab + b²","Square of a sum","Example: 103² = (100 + 3)² = 10609"),("(a − b)²  =  a² − 2ab + b²","Square of a difference","Example: 98² = (100 − 2)² = 9604"),("a² − b²  =  (a + b)(a − b)","Difference of two squares","Example: 51² − 49² = 100 × 2 = 200"),("(a + b)³  =  a³ + 3a²b + 3ab² + b³","Cube of a sum","Example: 11³ = (10 + 1)³ = 1331")],
 legend=None,
 tip=["Spot the pattern before you multiply or factorise.","They make mental maths and factorising much faster."],
 example=["Expand: (x + 4)² = x² + 8x + 16","Factorise: x² − 9 = (x + 3)(x − 3)"],
 qr=("quiz/maths/9","maths-identities"),cta="Practise Maths, free",note=FN,h1="Use them to",h2="More examples")
add("maths-mensuration-volume-poster",tag="Class 9-10 Maths",title="Volume & Surface Area",sub="Cylinder, cone, sphere and hemisphere",
 cards=[("V  =  πr²h","Cylinder volume","Curved surface = 2πrh;  total surface = 2πr(r + h)"),("V  =  (1/3)πr²h","Cone volume","Slant height l = √(r² + h²);  curved surface = πrl"),("V  =  (4/3)πr³","Sphere volume","Surface area = 4πr²"),("V  =  (2/3)πr³","Hemisphere volume","Curved surface = 2πr²;  total surface = 3πr²")],
 legend=[("r","radius","cm, m"),("h","height","cm, m"),("l","slant height","cm, m"),("π","pi","22/7 or 3.14")],
 tip=["Volume is in cubic units (cm³); area is in square units (cm²).","Use the same unit for r and h before you calculate."],
 example=["Sphere of radius 7 cm","V = (4/3) × (22/7) × 7³","V = 4312 / 3 ≈ 1437.3 cm³"],
 qr=("quiz/maths/10","maths-mensuration"),cta="Practise Maths, free",note=FN,h1="Remember",h2="Quick example")
add("english-modal-verbs-poster",tag="Class 8-9 English",title="Modal Verbs",sub="Ability, permission, obligation and advice",
 cards=[("can  /  could","Ability","She can swim. He could read at the age of four."),("may  /  might","Permission and possibility","May I come in? It might rain today."),("must  /  have to","Obligation and necessity","You must wear a helmet. We have to leave now."),("should  /  ought to","Advice","You should revise daily. He ought to apologise.")],
 legend=None,
 tip=["Modal + base verb: she can sing.","Never add -s or -ing to the verb after a modal."],
 example=["Wrong: He can sings well.","Right: He can sing well.","Wrong: You must to go.   Right: You must go."],
 qr=("quiz/9","english-modals"),cta="Practise English, free",note=FN,h1="Golden rules",h2="Fix it")
add("english-clauses-poster",tag="Class 11 English",title="Clauses",sub="Independent and dependent clauses",
 cards=[("Independent clause","Makes sense on its own","The bell rang."),("Noun clause","Acts as a noun (subject or object)","I know that he is honest."),("Adjective clause","Describes a noun; starts with who, which or that","The book that I bought is old."),("Adverb clause","Tells when, why, where or how","We stayed at home because it rained.")],
 legend=None,
 tip=["A clause has its own subject and verb.","A dependent clause cannot stand alone: it needs a main clause."],
 example=["Although she was tired, she finished the work.","Dependent: although she was tired","Main: she finished the work"],
 qr=("quiz/11","english-clauses"),cta="Practise Class 11 English, free",note=FN,h1="Spot the clause",h2="Quick test")
add("english-active-passive-voice-poster",tag="Class 8-10 English",title="Active & Passive Voice",sub="Change the voice in four common tenses",
 cards=[("is / am / are  +  V3","Present simple","She writes a letter. A letter is written by her."),("was / were  +  V3","Past simple","She wrote a letter. A letter was written by her."),("will be  +  V3","Future simple","She will write a letter. A letter will be written by her."),("has / have been  +  V3","Present perfect","She has written a letter. A letter has been written by her.")],
 legend=None,
 tip=["1. The object of the active sentence becomes the subject.","2. Use the right form of 'be' + past participle (V3).","3. Add 'by + agent' only if it matters."],
 example=["Active: The chef cooked the meal.","Passive: The meal was cooked by the chef."],
 qr=("quiz/9","english-passive"),cta="Practise English, free",note=FN,h1="Three steps",h2="Try it")
if __name__=="__main__":
    for slug,k in P:
        qp,camp=k.pop("qr");k["qrurl"]=U%(qp,camp);k["note"]=k.pop("note")
        k["footer_note"]=k.pop("note");poster(slug+".pdf",**k)
    print(len(P),"built")
