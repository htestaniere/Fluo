/* Données de Fluo : phrases, mots, connecteurs, faux amis, checklist, lexique. Modifiable librement. */
/* ---------- données : phrases ---------- */
const P=[
['Résumé',[['Structure en 5 phrases',['… has attracted growing attention in recent years.','… is a critical issue for …','This paper presents / proposes / investigates …','The approach combines X with Y to …','The method is validated through numerical simulations and experiments on …','Results show that the proposed strategy reduces X by …% compared with …','The findings provide insight into / offer guidelines for …']]]],
['Introduction',[
 ['Poser le contexte',['X has attracted growing / considerable attention in recent years.','X plays a key role in …','X is a central issue in …','With the emergence of …, there is an increasing need for …','A wide range of applications rely on …','X has become a major concern for …','X is widely recognised as …','Over the past decade, significant progress has been made in …','X remains one of the main challenges in …','In the context of …, X is of particular interest.']],
 ['Résumer l\'état de l\'art',['Several approaches have been proposed to …','Early work focused on …, whereas more recent studies have …','[12] pioneered …','[12] extended this framework to …','Building on [5], the authors of [7] introduced …','A comprehensive review can be found in [3].','Existing methods can be broadly classified into three categories: …','A common approach consists in …','This line of research was further developed in …','Among the most widely used techniques are …','[4] reported / argued / pointed out that …','Similar conclusions were drawn in …']],
 ['Pointer un manque',['However, little attention has been paid to …','To the best of our knowledge, no study has addressed …','These methods typically assume …, which does not hold when …','Despite these advances, X remains an open problem.','X remains largely unexplored.','A major limitation of existing approaches is …','Most studies are restricted to …','These approaches suffer from …','The question of … has received limited attention.','Such methods are ill-suited to …','The influence of X on Y is still poorly understood.']],
 ['Annoncer la contribution',['This paper addresses this gap by …','The main contributions of this work are threefold:','In contrast to previous work, the proposed approach …','Unlike [8], we explicitly account for …','The novelty of this work lies in …','The objective of this study is to …','This work extends our previous study [10] by …','The remainder of this paper is organised as follows.','Section 3 is devoted to …; Section 4 details …; concluding remarks are given in Section 6.']]]],
['Méthode',[
 ['Système et hypothèses',['The system under consideration consists of …','The model is derived from / based on …','Under the assumption that …','For the sake of simplicity / tractability, we neglect …','Without loss of generality, we assume …','The dynamics are described by …','X is modelled as a first-order lag.','The following assumptions are made:','This assumption is reasonable since …','X is considered constant over the time horizon.','Coupling effects are taken into account through …','A lumped-parameter model is adopted.']],
 ['Commande, identification, essais',['The control law is designed so as to …','The controller is synthesised using …','Stability is guaranteed provided that …','The parameters were identified from …','A least-squares estimation was carried out.','The experimental set-up is depicted in Fig. 2.','Measurements were sampled at 1 kHz.','Tests were performed under …','Each test was repeated five times to ensure repeatability.','The procedure is summarised in Algorithm 1.','The model was implemented in MATLAB/Simulink.','The controller runs in real time on a dSPACE platform.']],
 ['Équations',['The equation of motion reads …','… where m denotes the mass.','Substituting (3) into (5) yields …','Rearranging terms leads to …','Differentiating (2) with respect to time gives …','It follows from (4) that …','Equation (6) can be rewritten as …','Let x be the state vector.','It should be noted that …','Recall that …','The proof is given in Appendix A.','… where the superscript ⊤ denotes transposition.']]]],
['Figures',[['Commenter une figure',['Fig. 4 depicts / reports / compares …','The left panel shows …, while the right panel …','The dashed line corresponds to …','Solid lines denote simulations; markers denote measurements.','The shaded area represents the ±1σ band.','Table 2 lists / summarises the parameters.','The grey region indicates the saturation zone.','Results are plotted on a logarithmic scale.','The inset provides a close-up view of …','Values are normalised with respect to …']]]],
['Résultats',[
 ['Présenter',['As can be seen in Fig. 4, …','As shown in Table 2, …','The results are summarised in Table 3.','The simulated and measured responses are in good agreement.','The model reproduces the measured behaviour with an RMS error below …%.','The proposed controller reduces the peak roll angle by …%.','It is worth noting that …','Interestingly, …','A closer look at Fig. 5 reveals that …','Of particular interest is …']],
 ['Tendances',['X increases steadily with …','X rises sharply above …','X decreases gradually as …','X drops sharply beyond …','X levels off at …','X remains constant over …','X fluctuates around …','X reaches a maximum at …','The error converges to zero.','X scales with …','X is inversely proportional to …']],
 ['Comparer',['Compared with the passive case, …','Relative to …, X …','X outperforms Y in terms of …','X yields comparable performance to Y while requiring …','This is consistent with / in line with the findings of [9].','In contrast, the open-loop configuration …','A trade-off between X and Y is observed.','X exhibits a lower overshoot than Y, at the expense of a longer settling time.','The difference becomes more pronounced at high speed.','Both approaches perform similarly, except for …','These results contrast with those reported in [6].']],
 ['Quantifier',['a twofold / threefold increase','an order of magnitude lower','on average','up to …','remains within ±2%','ranges from X to Y','is of the order of …','falls below …','exceeds …','a reduction of 20% (≠ a reduction to 20%)','percentage points (différence entre deux %)']]]],
['Discussion',[
 ['Interpréter',['This can be attributed to …','This can be explained by …','This behaviour stems from / arises from …','A possible explanation is that …','This highlights the importance of …','These findings imply that …','This discrepancy is likely due to unmodelled dynamics.','This confirms the relevance of …','From a practical standpoint, …','This has important implications for …','One may argue that …; however, …']],
 ['Nuancer',['These results suggest that …','X appears to …','X is likely to …','X tends to …','To some extent, …','In most cases, …','Under these conditions, …','These results should be interpreted with caution, since …','Within the operating range considered, …','Although preliminary, these results …']]]],
['Conclusion',[
 ['Limites',['The present study is limited to …','One limitation of this approach is that …','The validity of the model is restricted to …','The proposed method relies on the availability of …','The experimental validation was conducted on a reduced-scale prototype only.','These conclusions may not extend to …']],
 ['Perspectives',['Future work will focus on …','A natural extension would be to …','This opens the way to …','This paves the way for …','Further research is needed to …','It would be of interest to …','Experimental validation on the full-scale vehicle is ongoing.']],
 ['Conclure',['This paper has presented …','The results demonstrate that …','Overall, these results …','Taken together, these results …','The main outcome of this work is …','The proposed framework provides a basis for …']],
 ['Remerciements',['This work was supported by … under grant …','The authors gratefully acknowledge …','The authors would like to thank … for fruitful discussions.']]]],
['Reviewers',[['Répondre aux reviewers',['We thank the reviewer for this insightful comment.','We agree with the reviewer that …; accordingly, Section 3 has been revised.','Following the reviewer\'s suggestion, we have added …','This point has been clarified in the revised manuscript (p. 5, l. 12).','We respectfully disagree with this comment, since …','While we acknowledge this limitation, … lies beyond the scope of the present paper.','The reviewer raises an important point.','Changes are highlighted in blue in the revised version.']]]]
];

/* ---------- données : mots ---------- */
const W=[
['Verbes',[
['show','demonstrate, indicate, reveal, highlight, confirm, illustrate, suggest, point to','demonstrate = preuve forte ; indicate / suggest = plus prudent ; illustrate pour une figure ; reveal = met au jour quelque chose de caché.'],
['use','employ, rely on, adopt, exploit, leverage, resort to, make use of, draw on, harness','rely on = dépendance ; exploit = tirer parti d\'une propriété ; resort to = faute de mieux ; draw on = s\'inspirer de travaux.'],
['study','investigate, examine, analyse, assess, explore, address, scrutinise, look into','address un problème ; assess une performance ; explore = plus ouvert.'],
['give','yield, provide, produce, result in, lead to, deliver, afford, give rise to','The proposed law yields a 30 % reduction ; give rise to = provoquer (souvent un effet indésirable).'],
['improve','enhance, increase, outperform, mitigate, reduce, refine, boost, strengthen','mitigate oscillations, enhance robustness, refine the model, outperform a baseline.'],
['find','observe, identify, obtain, establish, determine, uncover, detect','establish = résultat théorique ; observe = expérimental.'],
['propose','introduce, present, put forward, develop, design, derive, formulate, devise','derive un modèle ; formulate un problème d\'optimisation ; devise une stratégie.'],
['compute','calculate, evaluate, estimate, determine, quantify, approximate','estimate si incertitude ; quantify pour mesurer un effet.'],
['depend on','be governed by, be driven by, hinge on, be a function of, vary with','The damping force is governed by the valve opening.'],
['affect','influence, impact, alter, govern, modulate, degrade, compromise','affect (verbe) ≠ effect (nom). compromise stability = négatif.'],
['explain','account for, clarify, elucidate, shed light on, justify','account for = expliquer ou prendre en compte ; shed light on un mécanisme.'],
['need','require, call for, necessitate, entail, demand','This approach entails a higher computational cost.'],
['change','vary, modify, adjust, alter, shift, evolve, fluctuate','adjust = volontaire ; fluctuate = autour d\'une valeur ; shift = décalage.'],
['keep','maintain, preserve, retain, sustain','preserve stability, retain the dominant dynamics.'],
['remove','eliminate, discard, suppress, filter out, reject','reject disturbances (vocabulaire de l\'automatique).'],
['check','verify, validate, assess, ascertain, cross-check','validate un modèle sur données ; verify une condition.'],
['choose','select, opt for, set, tune, adopt','The gains were tuned to … ; set to pour une valeur.'],
['solve','tackle, overcome, resolve, handle, circumvent','circumvent = contourner une difficulté.'],
['reach','achieve, attain, converge to, settle at','The error converges to zero ; the output settles at …'],
['try to','aim to, seek to, attempt to, strive to','This work seeks to … (plus élégant que tries to).']]],
['Adjectifs',[
['important','key, crucial, critical, essential, major, central, pivotal, prominent','significant = à réserver au sens statistique en cas d\'ambiguïté.'],
['big','substantial, considerable, marked, pronounced, notable, sizeable','a marked decrease, a pronounced overshoot.'],
['small','slight, marginal, modest, limited, negligible, minor','negligible = qu\'on peut ignorer.'],
['good','satisfactory, accurate, effective, robust, favourable, reliable, sound','Choisir selon le critère : précision, efficacité, robustesse.'],
['bad','poor, inadequate, unsatisfactory, degraded, detrimental','detrimental to stability = nuisible à.'],
['new','novel, original, alternative, recent, emerging','novel est très fréquent : ne pas le répéter.'],
['hard','challenging, demanding, non-trivial, intricate, cumbersome','cumbersome = lourd à mettre en œuvre.'],
['easy','straightforward, simple, tractable, convenient','tractable = qu\'on peut résoudre ou calculer.'],
['similar','comparable, analogous, akin to, consistent with','akin to = registre soutenu.'],
['main','primary, principal, dominant, predominant, chief','the dominant mode.'],
['many','numerous, a wide range of, a variety of, a host of, multiple','a number of + pluriel ; the number of + singulier.']]],
['Adverbes',[
['very','highly, particularly, considerably, remarkably, substantially','Souvent mieux : supprimer very et prendre un adjectif plus fort.'],
['also','moreover, furthermore, in addition, likewise, similarly','Pas trois Moreover de suite.'],
['clearly','evidently, markedly, distinctly, unambiguously','clearly peut sonner arrogant si ce n\'est pas évident.'],
['mainly','primarily, predominantly, largely, chiefly, essentially','The error is largely due to …'],
['nearly','approximately, roughly, almost, virtually','virtually unchanged.'],
['only','solely, exclusively, merely, purely','merely minimise (« ne … que »).']]]];

const C=[['Ajouter','moreover, furthermore, in addition, besides, additionally, likewise'],['Opposer','however, nevertheless, nonetheless, yet, whereas, while, in contrast, conversely, on the other hand'],['Concéder','although, even though, despite, in spite of, admittedly, albeit'],['Cause','because, since, as, owing to, due to, given that, in view of'],['Conséquence','therefore, thus, hence, consequently, as a result, accordingly, it follows that'],['But','in order to, so as to, so that, to this end'],['Condition','provided that, as long as, unless, assuming that'],['Exemple','for instance, for example, e.g., such as, namely, in particular, notably'],['Reformuler','in other words, that is, i.e., more precisely, put differently'],['Préciser','specifically, in this respect, in this regard'],['Séquence','first, then, subsequently, finally, next, prior to, once'],['Simultané','meanwhile, simultaneously, concurrently, in parallel'],['Conclure','overall, in summary, to sum up, ultimately']];

const F=[['actually','en fait, en réalité','currently, at present (= actuellement)'],['eventually','finalement, à terme','possibly, if needed (= éventuellement)'],['sensible','raisonnable','sensitive (= sensible)'],['to realise','se rendre compte','carry out, perform, build (= réaliser)'],['important (une grandeur)','—','large, high, substantial'],['command (un signal)','ordre','control input, control signal'],['to control (= vérifier)','commander, réguler','check, verify'],['to precise','—','specify, clarify'],['to assist to','aider','attend (= assister à)'],['to pretend','faire semblant','claim (= prétendre)'],['to resume','reprendre','summarise (= résumer)'],['consequent','qui résulte de','considerable, substantial (= conséquent)'],['conductor','chef d\'orchestre, conducteur électrique','driver (véhicule)'],['experience (= essai)','vécu, expérience acquise','experiment, test'],['manipulation (TP)','manipulation (péjoratif)','experiment, lab session'],['a formation','formation géologique','training'],['a problematic','—','the problem, the research question'],['a thematic','—','a topic, a theme'],['dispositive','—','device, set-up'],['allows to + verbe','incorrect','allows us to …, enables X to …'],['permits to','incorrect','makes it possible to …'],['a performance','un spectacle','performance (indénombrable)'],['informations, datas','—','information, data'],['an equipment, a research','—','a piece of equipment, a study'],['in this paper, we will','futur inutile','In this paper, we present …'],['thanks to (répété)','familier','owing to, by means of, through'],['at the opposite','—','conversely, on the contrary'],['in the same time','—','at the same time, meanwhile'],['according to me','—','in our view'],['an hysteresis','—','a hysteresis (h aspiré)'],['depending of','—','depending on'],['since 2 years','—','for two years']];

const CK=[['Avant d\'écrire',['Je peux résumer la contribution en une phrase','J\'ai lu 3 à 5 articles récents de la revue visée','J\'ai vérifié le format de la revue (longueur, UK/US, références)']],
['Titre et résumé',['Le titre contient les mots-clés qu\'un lecteur chercherait','Le résumé suit contexte, problème, méthode, résultat, portée','Le résumé donne au moins un chiffre clé','Pas de référence ni d\'abréviation non définie dans le résumé']],
['Introduction',['Le manque dans la littérature est explicite','Les contributions sont listées clairement','Chaque référence citée sert l\'argument','Le plan de l\'article est annoncé']],
['Méthode',['Toutes les hypothèses sont énoncées et justifiées','Chaque variable est définie à sa première apparition','Les notations sont cohérentes partout','Les essais ou simulations sont reproductibles (paramètres, fréquences, logiciels)']],
['Résultats et figures',['Chaque figure est citée dans le texte avant d\'apparaître','Axes avec unités, police lisible une fois imprimé','Les légendes se comprennent sans le texte','La comparaison se fait avec une référence pertinente (passif, état de l\'art)','Les résultats sont chiffrés, pas seulement décrits']],
['Discussion et conclusion',['Les écarts modèle / mesure sont expliqués','Les limites sont reconnues','La conclusion n\'introduit aucun nouveau résultat','Les perspectives sont concrètes']],
['Langue',['Le vérificateur ne signale plus de faux ami','Un même concept = un même terme partout','Ni contraction, ni futur inutile','Phrases de 30 mots au plus en général']],
['Avant soumission',['Les co-auteurs ont relu et validé','Les références sont complètes et au bon format','Financements et remerciements mentionnés','La lettre au rédacteur (cover letter) est prête']]];


const SAMPLE="Actually, semi-active dampers are very important for vehicle stability. In this paper, we will present a novel control law which allows to reduce the roll angle. The model shows that the damping force depends of the valve opening. Moreover, the results show that the proposed approach is very efficient. Moreover, we don't consider the actuator dynamics because it's too complex and the informations about the hydraulic circuit are limited. We perform an analysis of the closed-loop behaviour and of the modeling errors. The MPC controller is compared with a closed loop PID controller. Eventually, the experiments realized on the test bench show an important reduction of the oscillations, thanks to the observer, thanks to the feedback and thanks to the careful tuning of the gains of the controller in the different operating conditions considered in this study, which is a novel result.";

/* ---------- lexique technique FR → EN : [français, anglais, usage / collocation, domaine] ---------- */
const LEX=[
['commande (la discipline)','control','control theory, control engineering ; « command » = un ordre','Automatique'],
['loi de commande','control law','design / synthesise a control law','Automatique'],
['signal de commande','control input, control signal','the control input u(t) ; jamais « command »','Automatique'],
['correcteur, régulateur','controller','a PID controller, the controller gains','Automatique'],
['asservissement','closed-loop control, feedback control','servo = surtout pour un servomoteur ou une position','Automatique'],
['boucle fermée / ouverte','closed loop / open loop','nom : in closed loop ; adjectif : a closed-loop test','Automatique'],
['consigne','setpoint, reference','track a reference ; reach the setpoint','Automatique'],
['suivre une consigne','track a reference','reference tracking, tracking error','Automatique'],
['erreur statique','steady-state error','zero steady-state error','Automatique'],
['dépassement','overshoot','a 10 % overshoot ; overshoot the setpoint','Automatique'],
['temps de réponse','settling time','à 5 % : 5 % settling time ; rise time = temps de montée','Automatique'],
['temps de montée','rise time','10–90 % rise time','Automatique'],
['rejet de perturbation','disturbance rejection','reject / attenuate disturbances','Automatique'],
['bruit de mesure','measurement noise','noise attenuation, sensor noise','Automatique'],
['bande passante','bandwidth','closed-loop bandwidth of 5 Hz','Automatique'],
['marge de phase / de gain','phase margin / gain margin','a phase margin of 45°','Automatique'],
['pôles, placement de pôles','poles, pole placement','place the closed-loop poles','Automatique'],
['fonction de transfert','transfer function','the transfer function from u to y','Automatique'],
['représentation d\'état','state-space representation','state-space model, state vector','Automatique'],
['observateur','observer','a Luenberger observer ; state estimator','Automatique'],
['commande prédictive','model predictive control (MPC)','prediction horizon, control horizon','Automatique'],
['commande à gains programmés','gain-scheduled control','gain scheduling with respect to speed','Automatique'],
['commande par retour d\'état','state feedback control','state feedback gain K','Automatique'],
['anticipation, action anticipative','feedforward','feedforward compensation','Automatique'],
['commande robuste','robust control','robust to parameter uncertainties','Automatique'],
['saturation','saturation','actuator saturation, anti-windup','Automatique'],
['stabilité asymptotique','asymptotic stability','the origin is asymptotically stable','Automatique'],
['fonction de Lyapunov','Lyapunov function','a quadratic Lyapunov function candidate','Automatique'],
['réglage des gains','gain tuning','the gains were tuned to …','Automatique'],
['commande semi-active','semi-active control','skyhook, groundhook control','Automatique'],
['modèle orienté commande','control-oriented model','low-order, control-oriented model','Modélisation'],
['modèle de connaissance','physics-based model, first-principles model','white-box model','Modélisation'],
['modèle de comportement','data-driven model, black-box model','grey-box model = modèle hybride','Modélisation'],
['identification','system identification','identify parameters from measured data','Modélisation'],
['recalage','model updating, calibration','calibrate the model against measurements','Modélisation'],
['hypothèse simplificatrice','simplifying assumption','under the simplifying assumption that …','Modélisation'],
['linéariser autour d\'un point de fonctionnement','linearise around an operating point','equilibrium point, operating point','Modélisation'],
['point de fonctionnement','operating point','across the operating range','Modélisation'],
['paramètres localisés','lumped parameters','lumped-parameter model','Modélisation'],
['degré de liberté','degree of freedom (DOF)','a 7-DOF vehicle model','Modélisation'],
['non-linéarité','nonlinearity','hysteresis, dead zone, saturation','Modélisation'],
['zone morte','dead zone, deadband','valve deadband','Modélisation'],
['hystérésis','hysteresis','a hysteresis loop','Modélisation'],
['retard pur','time delay, dead time','input delay','Modélisation'],
['constante de temps','time constant','a first-order lag with time constant τ','Modélisation'],
['premier ordre','first-order system, first-order lag','second-order system','Modélisation'],
['valider un modèle','validate a model','model validation against experimental data','Modélisation'],
['écart modèle / mesure','model mismatch, discrepancy','unmodelled dynamics','Modélisation'],
['dynamique négligée','unmodelled dynamics','neglected high-frequency dynamics','Modélisation'],
['véhicule multi-articulé','multi-articulated vehicle','articulated vehicle, road train','Véhicule'],
['convoi','convoy, platoon','platoon = convoi de véhicules autonomes en file','Véhicule'],
['remorque','trailer','semi-trailer = semi-remorque','Véhicule'],
['attelage','coupling, hitch','hitch point, articulation joint','Véhicule'],
['articulation','articulation joint','articulation angle','Véhicule'],
['essieu','axle','front / rear axle','Véhicule'],
['roulis','roll','roll angle, roll rate, rollover','Véhicule'],
['tangage','pitch','pitch angle','Véhicule'],
['lacet','yaw','yaw rate','Véhicule'],
['dérive (pneumatique)','sideslip, slip angle','vehicle sideslip angle β ; tyre slip angle α','Véhicule'],
['accélération latérale','lateral acceleration','in g or m/s²','Véhicule'],
['transfert de charge','load transfer','lateral load transfer ratio (LTR)','Véhicule'],
['renversement','rollover','rollover risk, rollover index','Véhicule'],
['mise en portefeuille','jackknifing','jackknife angle','Véhicule'],
['ripage, ballant de remorque','trailer sway, snaking','sway mode, snaking oscillation','Véhicule'],
['changement de voie','lane change','double lane change (ISO 3888)','Véhicule'],
['virage','cornering, turn','steady-state cornering','Véhicule'],
['tenue de route','handling','handling and stability','Véhicule'],
['confort','ride comfort','ride comfort vs road holding','Véhicule'],
['suspension','suspension','sprung / unsprung mass','Véhicule'],
['masse suspendue','sprung mass','unsprung mass = masse non suspendue','Véhicule'],
['pneumatique','tyre (UK), tire (US)','tyre model, cornering stiffness','Véhicule'],
['rigidité de dérive','cornering stiffness','N/rad','Véhicule'],
['empattement','wheelbase','track width = voie','Véhicule'],
['centre de gravité','centre of gravity (CoG)','CoG height','Véhicule'],
['amortisseur','damper','shock absorber = plutôt usage grand public','Hydraulique & mécatronique'],
['amortissement','damping','damping coefficient, damping ratio','Hydraulique & mécatronique'],
['taux d\'amortissement','damping ratio','ζ','Hydraulique & mécatronique'],
['vérin','actuator, cylinder','hydraulic cylinder ; double-acting cylinder','Hydraulique & mécatronique'],
['tige de vérin','piston rod','rod side / piston side','Hydraulique & mécatronique'],
['chambre (de vérin)','chamber','rod-side chamber, piston-side chamber','Hydraulique & mécatronique'],
['distributeur','directional control valve','4/3 directional valve','Hydraulique & mécatronique'],
['électrovanne','solenoid valve','proportional solenoid valve','Hydraulique & mécatronique'],
['vanne proportionnelle','proportional valve','valve opening, spool position','Hydraulique & mécatronique'],
['bobine','coil, solenoid','coil current','Hydraulique & mécatronique'],
['orifice, restriction','orifice, restriction','orifice flow equation','Hydraulique & mécatronique'],
['débit','flow rate','volumetric flow rate Q','Hydraulique & mécatronique'],
['perte de charge','pressure drop','pressure loss across the valve','Hydraulique & mécatronique'],
['accumulateur','accumulator','gas-charged accumulator','Hydraulique & mécatronique'],
['module de compressibilité','bulk modulus','effective bulk modulus of the oil','Hydraulique & mécatronique'],
['fuite','leakage','internal leakage','Hydraulique & mécatronique'],
['frottement sec','Coulomb friction, dry friction','viscous friction = frottement visqueux','Hydraulique & mécatronique'],
['carte électronique','printed circuit board (PCB)','PCB design, board','Hydraulique & mécatronique'],
['hacheur, MLI','PWM driver, pulse-width modulation','PWM duty cycle','Hydraulique & mécatronique'],
['capteur','sensor','displacement sensor, pressure sensor','Essais & mesure'],
['capteur de déplacement','displacement sensor, LVDT','linear position sensor','Essais & mesure'],
['centrale inertielle','inertial measurement unit (IMU)','gyroscope, accelerometer','Essais & mesure'],
['banc d\'essai','test bench, test rig','hardware-in-the-loop (HIL) test bench','Essais & mesure'],
['essai, manip','experiment, test','run an experiment, conduct tests ; jamais « manipulation »','Essais & mesure'],
['campagne d\'essais','test campaign','an experimental campaign','Essais & mesure'],
['montage expérimental','experimental set-up','set-up (nom) / set up (verbe)','Essais & mesure'],
['maquette, prototype à échelle réduite','reduced-scale prototype, scale model','1:5 scale prototype','Essais & mesure'],
['taille réelle','full-scale','full-scale vehicle','Essais & mesure'],
['acquisition','data acquisition','acquisition system, sampled at 1 kHz','Essais & mesure'],
['fréquence d\'échantillonnage','sampling frequency, sampling rate','sampling period Ts','Essais & mesure'],
['temps réel','real time (nom), real-time (adj.)','runs in real time ; a real-time platform','Essais & mesure'],
['étalonnage','calibration','calibrate the sensor','Essais & mesure'],
['répétabilité','repeatability','reproducibility = reproductibilité','Essais & mesure'],
['incertitude de mesure','measurement uncertainty','± 2 % uncertainty','Essais & mesure'],
['écart-type','standard deviation','mean ± one standard deviation','Essais & mesure'],
['valeur efficace','root mean square (RMS) value','RMS error','Essais & mesure'],
['erreur quadratique moyenne','root mean square error (RMSE)','mean absolute error (MAE)','Essais & mesure'],
['filtre passe-bas','low-pass filter','cut-off frequency','Maths & signal'],
['fréquence de coupure','cut-off frequency','a 10 Hz cut-off','Maths & signal'],
['réponse indicielle','step response','impulse response = réponse impulsionnelle','Maths & signal'],
['réponse fréquentielle','frequency response','Bode plot','Maths & signal'],
['régime permanent / transitoire','steady state / transient','steady-state value ; transient response','Maths & signal'],
['valeur propre','eigenvalue','eigenvector = vecteur propre','Maths & signal'],
['matrice définie positive','positive definite matrix','P ≻ 0','Maths & signal'],
['inégalité matricielle linéaire','linear matrix inequality (LMI)','LMI-based synthesis','Maths & signal'],
['problème d\'optimisation','optimisation problem','cost function, constraints, solver','Maths & signal'],
['fonction de coût','cost function, objective function','minimise the cost function','Maths & signal'],
['contrainte','constraint','subject to the constraints','Maths & signal'],
['pas de temps','time step','fixed-step solver','Maths & signal'],
['condition initiale','initial condition','zero initial conditions','Maths & signal'],
['démonstration','proof','the proof is given in Appendix A','Maths & signal'],
['sans perte de généralité','without loss of generality','—','Maths & signal'],
['thèse CIFRE','industrial PhD (CIFRE)','in partnership with …','Rédaction & labo'],
['directeur de thèse','PhD supervisor','co-supervisor = co-encadrant(e)','Rédaction & labo'],
['soutenance','PhD defence (UK), defense (US)','viva = soutenance au Royaume-Uni','Rédaction & labo'],
['article de revue','journal paper, journal article','conference paper = article de conférence','Rédaction & labo'],
['actes de conférence','conference proceedings','—','Rédaction & labo'],
['relecteur','reviewer','reviewer comments, review report','Rédaction & labo'],
['éditeur associé','associate editor','handling editor','Rédaction & labo'],
['soumettre','submit','submission, revised manuscript','Rédaction & labo'],
['révision majeure / mineure','major / minor revision','accept, reject','Rédaction & labo'],
['état de l\'art','state of the art (nom), state-of-the-art (adj.)','a review of the state of the art','Rédaction & labo'],
['travaux futurs','future work','indénombrable : no « future works »','Rédaction & labo'],
['remerciements','acknowledgements (UK), acknowledgments (US)','—','Rédaction & labo']
];

const SAMPLE_TEX=String.raw`\documentclass{article}
\begin{document}
\begin{abstract}
Multi-articulated vehicles are sensitive to roll and trailer sway. This paper presents a semi-active damping strategy for a convoy of light urban vehicles. The approach combines a control-oriented damper model with a gain-scheduled controller. Simulations and experiments on a reduced-scale prototype demonstrate a marked reduction of the roll angle.
\end{abstract}

\section{Introduction}
Light urban convoys are an emerging solution for passenger transport~\cite{smith2021,lee2023}. However, little attention has been paid to their roll stability. The model predictive control (MPC) approaches of~\cite{wang2022} rely on active actuators. In this paper, we will present a semi-active alternative. The set-up is shown in Fig.~\ref{fig:bench} and the results in Fig.~\ref{fig:roll}.

\section{Modelling}
The damper is modelled as a first-order lag, see \eqref{eq:damper}.
\begin{equation}
\tau \dot{F} + F = c(i)\,v \label{eq:damper}
\end{equation}
\begin{equation}
c(i) = c_0 + k\,i \label{eq:coef}
\end{equation}
The parameters are listed in Table~\ref{tab:param}.

\begin{figure}
\caption{Roll angle during a double lane change.}\label{fig:roll}
\end{figure}
\begin{figure}
\caption{Experimental set-up.}\label{fig:bench}
\end{figure}
\begin{figure}
\caption{Valve characteristic.}\label{fig:valve}
\end{figure}

\section{Results}
The MPC controller is compared with the passive configuration (see Fig.~\ref{fig:speed}). The proposed controller reduces the roll angle.
\end{document}
`;

const REVIEW_EX=`Reviewer 1

1. The novelty of the paper with respect to [12] is not clear. The authors should better highlight their contribution.

2. The damper model neglects the oil compressibility. Please justify this assumption.

3. Fig. 5 is hard to read; the axis labels are too small.

4. It would be interesting to validate the controller on the full-scale vehicle.`;
