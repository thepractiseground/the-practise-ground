import os
from nb import *
U="https://www.thepractiseground.in/%s?utm_source=noticeboard&utm_medium=poster&utm_campaign=%s"
FN="Free to print and display in classrooms."
P=[]
def add(slug,**k):P.append((slug,k))
# ---------------- MATHS ----------------
add("maths-limits-continuity-poster",tag="Class 11-12 Maths",title="Limits & Continuity",sub="Four standard limits and two key rules",
 cards=[("sin x / x  =  1","As x tends to 0","Also tan x / x = 1, with x in radians"),
        ("(e^x − 1) / x  =  1","As x tends to 0","The derivative of e^x at 0 is 1"),
        ("ln(1 + x) / x  =  1","As x tends to 0","Natural logarithm"),
        ("(1 + 1/n)^n  =  e","As n tends to ∞","e is about 2.718")],
 legend=None,
 tip=["L'Hôpital's rule: for 0/0 or ∞/∞, differentiate the top and bottom separately, then take the limit.","A function is continuous at a if the left limit, the right limit and f(a) are all equal."],
 example=["Find the limit of sin 3x / x as x tends to 0.","= 3 × (sin 3x / 3x)","= 3 × 1 = 3"],
 qr=("quiz/maths-higher/11","maths-limits"),cta="Practise Class 11 Maths, free",note=FN,h1="Two key rules",h2="Quick example")
add("maths-matrices-determinants-poster",tag="Class 12 Maths",title="Matrices & Determinants",sub="The rules you use in every problem",
 cards=[("|A|  =  ad − bc","Determinant of a 2×2 matrix","Rows of A are (a, b) and (c, d)"),
        ("A inverse  =  adj A / |A|","Inverse of a matrix","Exists only when |A| is not 0"),
        ("(AB)′  =  B′A′","Transpose of a product","The order reverses"),
        ("AB  is not always  BA","Multiplication is not commutative","Columns of A must equal rows of B")],
 legend=None,
 tip=["|AB| = |A| × |B|.","For an n × n matrix, |kA| = k^n × |A|."],
 example=["A has rows (2, 3) and (1, 4).","|A| = 2×4 − 3×1 = 5","A inverse = (1/5) × rows (4, −3) and (−1, 2)"],
 qr=("quiz/maths-higher/12","maths-matrices"),cta="Practise Class 12 Maths, free",note=FN,h1="Remember",h2="Quick example")
add("maths-vectors-dot-cross-poster",tag="Class 12 Maths",title="Vectors: Dot & Cross Product",sub="Magnitude, angle and area in 3D",
 cards=[("a · b  =  |a||b| cosθ","Dot product (a number)","Zero when the vectors are perpendicular"),
        ("|a × b|  =  |a||b| sinθ","Cross product magnitude","Equals the area of the parallelogram on a and b"),
        ("a · b  =  a₁b₁ + a₂b₂ + a₃b₃","Dot product in components","Multiply matching components and add"),
        ("|a|  =  √(a₁² + a₂² + a₃²)","Magnitude of a vector","Unit vector = a / |a|")],
 legend=None,
 tip=["Parallel vectors: a × b = 0.","Perpendicular vectors: a · b = 0."],
 example=["a = (1, 2, 2) and b = (2, 0, 1)","a · b = 2 + 0 + 2 = 4","|a| = √(1 + 4 + 4) = 3"],
 qr=("quiz/maths-higher/12","maths-vectors"),cta="Practise Class 12 Maths, free",note=FN,h1="Two tests",h2="Quick example")
add("maths-probability-rules-poster",tag="Class 11-12 Maths",title="Probability Rules",sub="Addition, multiplication, conditional and Bayes",
 cards=[("P(A or B) = P(A) + P(B) − P(A and B)","Addition rule","For mutually exclusive events the last term is 0"),
        ("P(A and B)  =  P(A) × P(B | A)","Multiplication rule","For independent events, P(B | A) = P(B)"),
        ("P(A | B)  =  P(A and B) / P(B)","Conditional probability","The probability of A given that B has happened"),
        ("P(A | B)  =  P(B | A) P(A) / P(B)","Bayes' theorem","Reverses a conditional probability")],
 legend=None,
 tip=["P(not A) = 1 − P(A).","Every probability lies between 0 and 1."],
 example=["Two coins are tossed.","P(at least one head) = 1 − P(no heads)","= 1 − 1/4 = 3/4"],
 qr=("quiz/maths-higher/12","maths-probability"),cta="Practise Class 12 Maths, free",note=FN,h1="Remember",h2="Quick example")
# ---------------- PHYSICS ----------------
add("physics-electrostatics-poster",tag="Class 12 Physics",title="Electrostatics: Coulomb & Fields",sub="Force, field and potential of point charges",
 cards=[("F  =  k q₁ q₂ / r²","Coulomb's law","k = 9 × 10⁹ N m²/C²"),
        ("E  =  F / q","Electric field","Force per unit positive test charge, in N/C"),
        ("E  =  k q / r²","Field of a point charge","Points away from a positive charge"),
        ("V  =  k q / r","Electric potential","Work per unit charge, in volt (V)")],
 legend=[("q","charge","coulomb (C)"),("r","distance","metre (m)"),("F","force","newton (N)"),("E","field","N/C"),("V","potential","volt (V)")],
 tip=["Like charges repel. Unlike charges attract.","Field lines start on positive charges and end on negative charges."],
 example=["Two 1 μC charges are 1 m apart.","F = 9 × 10⁹ × (10^-6)² / 1²","F = 0.009 N"],
 qr=("quiz/physics/12","physics-electrostatics"),cta="Practise Class 12 Physics, free",note=FN,h1="Key ideas",h2="Quick example")
add("physics-kirchhoff-circuits-poster",tag="Class 12 Physics",title="Kirchhoff's Laws & Circuits",sub="Solve any DC circuit",
 cards=[("Current in  =  Current out","Junction rule (KCL)","Charge is conserved at every junction"),
        ("Loop voltages add to 0","Loop rule (KVL)","Energy is conserved around any closed loop"),
        ("R  =  R₁ + R₂ + R₃","Resistors in series","Same current through each; voltages add"),
        ("1/R  =  1/R₁ + 1/R₂ + 1/R₃","Resistors in parallel","Same voltage across each; currents add")],
 legend=[("V","voltage","volt (V)"),("I","current","ampere (A)"),("R","resistance","ohm (Ω)"),("P","power","watt (W)"),("E","emf","volt (V)")],
 tip=["Power: P = VI = I²R = V²/R.","With internal resistance r: terminal voltage V = E − Ir."],
 example=["6 Ω and 3 Ω in parallel across 6 V","R = (6 × 3) / (6 + 3) = 2 Ω","I = V / R = 6 / 2 = 3 A"],
 qr=("quiz/physics/12","physics-circuits"),cta="Practise Class 12 Physics, free",note=FN,h1="Key ideas",h2="Quick example")
add("physics-shm-poster",tag="Class 11 Physics",title="Simple Harmonic Motion",sub="Oscillations of springs and pendulums",
 cards=[("x  =  A sin(ωt + φ)","Displacement in SHM","A is amplitude, ω angular frequency, φ phase"),
        ("a  =  −ω² x","Acceleration in SHM","Always directed towards the mean position"),
        ("T  =  2π √(m / k)","Spring-mass time period","Heavier mass is slower. Stiffer spring is faster."),
        ("T  =  2π √(L / g)","Simple pendulum time period","Independent of mass; valid for small angles")],
 legend=[("A","amplitude","metre (m)"),("T","time period","second (s)"),("f","frequency","hertz (Hz)"),("ω","angular freq.","rad/s"),("k","spring constant","N/m")],
 tip=["f = 1 / T and ω = 2π f.","Maximum speed = Aω, reached at the mean position."],
 example=["A pendulum of length 1 m, g = 9.8 m/s²","T = 2π √(1 / 9.8)","T = about 2.0 s"],
 qr=("quiz/physics/11","physics-shm"),cta="Practise Class 11 Physics, free",note=FN,h1="Key ideas",h2="Quick example")
add("physics-thermodynamics-poster",tag="Class 11-12 Physics",title="Laws of Thermodynamics",sub="Heat, work and efficiency",
 cards=[("Q  =  ΔU + W","First law","Heat supplied = change in internal energy + work done by the gas"),
        ("W  =  P ΔV","Work at constant pressure","Positive when the gas expands"),
        ("PV  =  nRT","Ideal gas equation","R = 8.314 J/(mol K)"),
        ("η  =  1 − T₂ / T₁","Carnot engine efficiency","T₁ is hot, T₂ is cold, both in kelvin")],
 legend=None,
 tip=["Second law: heat does not flow by itself from a cold body to a hot one.","Isothermal: ΔU = 0. Adiabatic: Q = 0."],
 example=["An engine works between 600 K and 300 K.","η = 1 − 300 / 600 = 0.5","At most 50% of the heat becomes work."],
 qr=("quiz/physics/11","physics-thermo"),cta="Practise Class 11 Physics, free",note=FN,h1="Two more ideas",h2="Quick example")
# ---------------- CHEMISTRY ----------------
add("chemistry-electrochemistry-poster",tag="Class 12 Chemistry",title="Electrochemistry Essentials",sub="Cells, potentials and Faraday's laws",
 cards=[("E°cell  =  E°cathode − E°anode","Standard cell potential","The higher reduction potential is the cathode"),
        ("ΔG°  =  −n F E°cell","Free energy and cell potential","F = 96500 C/mol. Spontaneous when E°cell is positive."),
        ("E  =  E° − (0.059 / n) log Q","Nernst equation at 298 K","Q is the reaction quotient"),
        ("m  =  Z I t","Faraday's first law","Mass deposited is proportional to the charge passed")],
 legend=None,
 tip=["Oxidation at the anode, reduction at the cathode: AN OX, RED CAT.","In a galvanic cell, electrons flow from anode to cathode."],
 example=["E° of Zn = −0.76 V and E° of Cu = +0.34 V","E°cell = 0.34 − (−0.76) = 1.10 V","Positive, so the cell reaction is spontaneous."],
 qr=("quiz/chemistry/12","chem-electrochem"),cta="Practise Class 12 Chemistry, free",note=FN,h1="Remember",h2="Quick example")
add("chemistry-chemical-kinetics-poster",tag="Class 12 Chemistry",title="Chemical Kinetics",sub="Rate laws, order and the Arrhenius equation",
 cards=[("Rate  =  k [A]^m [B]^n","Rate law","Orders m and n come from experiment, not the equation"),
        ("[A]  =  [A]₀ − k t","Zero-order reaction","Rate does not depend on concentration"),
        ("ln [A]  =  ln [A]₀ − k t","First-order reaction","Half-life t½ = 0.693 / k"),
        ("k  =  A e^(−Ea / RT)","Arrhenius equation","The rate constant rises sharply with temperature")],
 legend=None,
 tip=["A first-order half-life does not depend on the starting concentration.","A catalyst lowers the activation energy Ea. It does not change ΔH."],
 example=["A first-order reaction has k = 0.0693 per minute.","t½ = 0.693 / 0.0693 = 10 minutes","After 20 minutes (two half-lives), 25% remains."],
 qr=("quiz/chemistry/12","chem-kinetics"),cta="Practise Class 12 Chemistry, free",note=FN,h1="Remember",h2="Quick example")
add("chemistry-chemical-equilibrium-poster",tag="Class 11 Chemistry",title="Chemical Equilibrium",sub="K, Q and Le Chatelier's principle",
 cards=[("Kc  =  [C]^c [D]^d / [A]^a [B]^b","Equilibrium constant","For aA + bB and cC + dD. Pure solids and liquids are left out."),
        ("Kp  =  Kc (RT)^Δn","Kp and Kc","Δn = moles of gaseous products − moles of gaseous reactants"),
        ("Q  <  K","The reaction moves forward","If Q > K it moves backward. If Q = K it is at equilibrium."),
        ("pH  =  pKa + log ([salt] / [acid])","Henderson equation (buffers)","A buffer works best when pH is close to pKa")],
 legend=None,
 tip=["Le Chatelier: a system at equilibrium opposes any change you impose on it.","A catalyst speeds up both directions equally. It does not change K."],
 example=["N₂ + 3H₂ gives 2NH₃ (all gases).","Δn = 2 − 4 = −2","Kp = Kc (RT)^−2"],
 qr=("quiz/chemistry/11","chem-equilibrium"),cta="Practise Class 11 Chemistry, free",note=FN,h1="Remember",h2="Quick example")
add("chemistry-solutions-colligative-poster",tag="Class 12 Chemistry",title="Solutions & Colligative Properties",sub="Concentration terms and what they change",
 cards=[("Molarity  =  n / V","Moles of solute per litre of solution","Changes with temperature"),
        ("Molality  =  n / kg solvent","Moles of solute per kg of solvent","Does not change with temperature"),
        ("p  =  x × p°","Raoult's law","Vapour pressure of a solvent falls when a solute is added"),
        ("ΔTb  =  Kb × m","Boiling point elevation","ΔTf = Kf × m for freezing point depression")],
 legend=None,
 tip=["Osmotic pressure: π = C R T.","Colligative properties depend on the number of solute particles, not their kind."],
 example=["1 mol of glucose in 1 kg of water (Kb = 0.52)","Molality = 1 mol/kg","ΔTb = 0.52 × 1 = 0.52 K"],
 qr=("quiz/chemistry/12","chem-solutions"),cta="Practise Class 12 Chemistry, free",note=FN,h1="Remember",h2="Quick example")
if __name__=="__main__":
    import os
    from fontTools.ttLib import TTFont
    FDD=os.path.join(os.path.dirname(os.path.abspath(__file__)),"fonts")+"/"
    os_=TTFont(FDD+"OpenSans_400Regular.ttf").getBestCmap();osb=TTFont(FDD+"OpenSans_700Bold.ttf").getBestCmap();vr=TTFont(FDD+"VarelaRound.ttf").getBestCmap()
    bad=[]
    def chk(s,cmaps,where):
        for ch in s:
            if ord(ch)>127 and any(ord(ch) not in cm for cm in cmaps):bad.append((where,ch,s[:40]))
    for slug,k in P:
        chk(k["title"],[vr],slug);chk(k["sub"],[vr],slug);chk(k["tag"],[osb],slug)
        for big,l,h in k["cards"]:chk(big,[osb],slug);chk(l,[osb],slug);chk(h,[os_],slug)
        for t in k["tip"]+k["example"]:chk(t,[os_],slug)
        for a,b,c in (k["legend"] or []):chk(a,[osb],slug);chk(b,[osb],slug);chk(c,[os_],slug)
    print("unsupported glyphs:",bad)
    os.makedirs("b4",exist_ok=True)
    for slug,k in P:
        k=dict(k);qp,camp=k.pop("qr");k["qrurl"]=U%(qp,camp);k["footer_note"]=k.pop("note");poster("b4/"+slug+".pdf",**k)
    print(len(P),"built")
