// ETD HSAJB — Intravenous Drug Handbook
// Emergency & Trauma Department, Hospital Sultanah Aminah Johor Bahru
import { useState, useMemo, useEffect, createElement } from "react";

// ─── JKN SELANGOR DILUTION PROTOCOL DATA (1st Ed 2017) ────
// Source: Bahagian Perkhidmatan Farmasi, JKN Selangor, KKM — 118 ED-relevant drugs
const DILUTION = [{"id":1,"name":"Abciximab","category":"thrombolytic","brand":"ReoPro® 2 mg/ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute desired dose (ml) in 250 ml of diluent to give concentration 40 µg/ml"],"administration":["IV bolus","• Administer undiluted over 1 min","IV infusion","• Administer at a maximum rate of 10 mcg/min"],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":["• Upon administration, solution must be filtered using low protein binding 0.2/0.22/5.0 µm syringe filter."],"ham":false,"tags":["abciximab","thrombolytic","reopro® 2 mg/ml"]},{"id":2,"name":"Acyclovir","category":"antibiotic","brand":"Zovirax® 250 mg/10 ml, Vaxcel Acyclovir 250 mg","diluent":"NS, Hartmann’s Solution, Sodium Chloride 0.45% w/v and Glucose 4% w/v","reconstitution":["Reconstitute with 10 ml WFI or NS"],"dilution":["Dilute 250 – 500 mg with 100 ml of diluent (concentration: 2.5 – 5 mg/ml)"],"administration":["IV infusion","• Administer over 1 hr"],"calculation":[],"storage":{"recon":"12 hr, 48 hr","dil":"24 hr, 48 hr"},"remarks":["• Do not give by IV bolus, IM or SC","• Administer IV infusion at a constant rate over at least 1 hr using infusion pump or micro drip","• Infusion concentration of 7 mg/ml or lower are recommended. Higher concentration of > 10 mg/ml","increases the risk of phlebitis","• Refrigerating reconstituted solutions may cause precipitation (which redissolves at RT)"],"ham":false,"tags":["acyclovir","antibiotic","zovirax® 250 mg/10 ml, vaxcel acyclovir 250 mg"]},{"id":3,"name":"Adenosine","category":"cardiac","brand":"Adenocor® 6 mg/2 ml injection","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IV bolus","• Administer over 2 seconds","• If given into an IV line , it should be injected as proximally as possible, and followed by a rapid saline","flush"],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":["• Administration should be carried out in a hospital setting with monitoring and cardio-respiratory","resuscitation equipment available for immediate use if necessary.","• During administration, continuous ECG monitoring is necessary as life threatening arrhythmia might","occur.","• Drug is intended for peripheral IV bolus only. Do not administer through central line (may cause","prolonged asystole)."],"ham":false,"tags":["adenosine","cardiac","adenocor® 6 mg/2 ml injection"]},{"id":4,"name":"Adrenaline","category":"vasopressor","brand":"CCM Adrenaline Injection 1 mg/ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute 1 mg up to 250 ml diluent (concentration: 4 mcg/ml)","• Single strength: Dilute 3 mg in 50 ml diluent (concentration: 60 mcg/ml)","• Double strength: Dilute 6 mg in 50 ml diluent (concentration: 120 mcg/ml)"],"administration":["IM, SC","• Use undiluted","Slow IV","• Use undiluted. Administer 1 mg dose over at least 1 min","IV infusion","• Bradycardia, hypotension / shock: Administer at 2 – 10 mcg/min or 0.1 - 0.5 mcg/kg/min (7 – 35","mcg/min)","• Bronchodilation, anaphylaxis, hypersensitivity reaction: Administer at 1 mcg/min up to 10 mcg/min.","Titrate up per response"],"calculation":[],"storage":{},"remarks":["• CCM Adrenaline contains Sodium Metabisulphite that may cause serious allergic type reactions.","• Rapidly denatured by oxidising agents and alkalis including sodium bicarbonate, halogens, nitrates,","nitrites and salts of iron, copper and zinc","• Incompatible with 5% Sodium Chloride","• Central line required for IV infusion administration","• Stability of Adrenaline in 5% dextrose injection decreases when pH >5.5"],"ham":true,"tags":["adrenaline","vasopressor","ccm adrenaline injection 1 mg/ml"]},{"id":5,"name":"Amikacin","category":"antibiotic","brand":"Apalin 100 mg/2 ml, 250 mg /2 ml & 500 mg/2 ml","diluent":"NS, D5, lactated Ringer’s Solution","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute in 100 – 200 ml diluent (concentration: 0.25 – 5 mg/ml)"],"administration":["IM","• Administer into large muscle mass","IV infusion","• Administer slowly over 30 – 60 min for children, adolescents and adults; 1 – 2 hr for infants"],"calculation":[],"storage":{"dil":"24 hr 60 days"},"remarks":["• Slow infusion may help to avoid neuromuscular blockade","• Discard dark-coloured solutions"],"ham":false,"tags":["amikacin","antibiotic","apalin 100 mg/2 ml, 250 mg /2 ml & 500 mg/2 ml"]},{"id":6,"name":"Aminophylline","category":"respiratory","brand":"DBL Aminophylline Injection 250 mg/10 ml","diluent":"D5, NS","reconstitution":["Not required"],"dilution":["Loading dose","• IV infusion"," Up to 250 mg: dilute in 50 ml diluent"," 250 – 500 mg: dilute in 100 ml diluent","Maintenance dose","• Continuous IV infusion"," 250 – 500 mg in 500 ml diluent"],"administration":["Loading dose","• IV infusion"," Administer over 20 – 30 min","Maintenance dose","• Continuous IV infusion"," Administer at a rate of 0.5 mg/kg/hr. Dose must be individualised based on patient characteristics,","clinical response, and steady state theophylline concentration. Rate of administration not to","exceed 20 – 25 mg/min"],"calculation":[],"storage":{},"remarks":["• IM administration not recommended","• Obtain serum drug level 20 – 30 min after starting continuous infusion","• Rapid administration may cause arrhythmia","• In patients with cor pulmonale, cardiac decompensation, or hepatic dysfunction and in those taking","drugs that markedly reduce theophylline clearance, do not exceed initial infusion rate of 21 mg/hr"],"ham":false,"tags":["aminophylline","respiratory","dbl aminophylline injection 250 mg/10 ml"]},{"id":7,"name":"Amiodarone","category":"cardiac","brand":"Cordarone 150 mg/3 ml","diluent":"D5","reconstitution":["Not required"],"dilution":["Minimum concentration: 300 mg/500 ml","Arrhythmias","• Loading dose: 5 mg/kg (150 mg – 300 mg) in 100 ml diluent .","• Maintenance dose: 10 – 20 mg/kg/day (max: 1.2 g) in 250 – 500 ml diluent","Ventricular fibrillation or pulseless ventricular tachycardia","• Loading dose: 5 mg/kg (300 mg) diluted in 20 ml diluent. Add 2.5 mg/kg (150 mg) if necessary,","• Followed by 900 mg in 500 ml over 24 hr"],"administration":["Arrhythmias","• Loading dose: Administer by IV infusion over 20 min to 2 hr","• Maintenance dose: Administer over 24 hr.","Ventricular fibrillation or pulseless ventricular tachycardia","• Loading dose: Administer by IV bolus","• Followed by IV infusion over 24 hr."],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":["• Drug levels above 3 mg/ml in D5 has been linked to high incidence of peripheral vein phlebitis; levels of","2.5 mg/ml or lower are less irritating. Therefore, for infusions longer than 1 hour, do not exceed","concentrations of more than 2 mg/ml, unless using central venous catheter."],"ham":true,"tags":["amiodarone","cardiac","cordarone 150 mg/3 ml"]},{"id":8,"name":"Amoxicillin-Clavulanate","category":"antibiotic","brand":"Co-Amoxiclav 1.2 g ( Amoxicillin 1000 mg & Potassium Clavulanate 200 mg )","diluent":"NS, WFI","reconstitution":["Reconstitute 1.2 g vial with 20 ml WFI to get a final volume of 20.9 ml"],"dilution":["IV infusion","• Dilute 1 vial (1.2 g) in 100 ml diluent"],"administration":["Slow IV","• Administer over 3 – 4 min","IV infusion","• Administer over 30 – 40 min (complete within 4 hr of reconstitution)"],"calculation":[],"storage":{"recon":"20 min","dil":"4 hr"},"remarks":["• Solutions should be made up to full infusion volume immediately after reconstitution"],"ham":false,"tags":["amoxicillin-clavulanate","antibiotic","co-amoxiclav 1.2 g ( amoxicillin 1000 mg & potassium clavulanate 200 mg )"]},{"id":9,"name":"Ampicillin","category":"antibiotic","brand":"Standacillin® Injection 500 mg","diluent":"NS","reconstitution":["Reconstitute 1 vial with 5 ml of WFI"],"dilution":["IV infusion","• Dilute the reconstituted solution to any amount of diluent","• Dilute 500 – 1000 mg in 50 ml diluent or 2000 mg in 100 ml diluent (max concentration: 30 mg/ml)"],"administration":["IM","• Administer the reconstituted solution through IM into large muscle mass.","Slow IV","• Administer the reconstituted solution over 3 – 5 min (250 – 500 mg) or over 10 – 15 min (1 – 2 g). Do","not exceed 100 mg/min.","IV infusion","• Administer over 15 – 30 min"],"calculation":[],"storage":{"recon":"Use immediately"},"remarks":["• Be aware that too-rapid infusion may cause seizures.","• Adjust rate of infusion so that the total dose is administered before admixture stability expires.","• Maximum concentration for infusion should not exceed 30 mg/ml due to concentration – dependent","stability restrictions."],"ham":false,"tags":["ampicillin","antibiotic","standacillin® injection 500 mg"]},{"id":10,"name":"Ampicillin-Sulbactam","category":"antibiotic","brand":"Sulbacin 1.5 g","diluent":"NS","reconstitution":["IV","• Reconstitute with 3.2 ml WFI","IM","• Reconstitute with 3.2 ml WFI or 0.5% Lignocaine HCl"],"dilution":["IV infusion","• Dilute with 50 – 100 ml diluent to give a concentration of 15 – 30 mg/ml"],"administration":["IV slow bolus","• Administer over 3 min","IV Infusion","• Administer over 15 – 30 min","IM","• Administer deep into large muscle mass"],"calculation":[],"storage":{"recon":"8 hr 72 hr"},"remarks":[],"ham":false,"tags":["ampicillin-sulbactam","antibiotic","sulbacin 1.5 g"]},{"id":11,"name":"Atracurium","category":"other","brand":"Atralex 25 mg/2.5 ml & 50 mg/5 ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute in diluent to obtain a concentration of ≥ 0.5 mg/ml"],"administration":["IV bolus","• Administer undiluted","IV infusion","• Administer at a rate of 0.3 – 0.6 mg/kg/hr"],"calculation":[],"storage":{"dil":"24 hr (NS), 8 hr (D5)"},"remarks":["• Atracurium is a hypotonic solution and must not be administered into the infusion line of a blood","transfusion","• Atracurium has acid pH, thus should not be mixed with alkaline solutions (e.g.: barbiturate solutions)","• When injecting a small vein, it is important to flush with saline before and after","• Do not use lactated Ringer’s Solution because of increased risk of spontaneous degradation","• Not to give by IM"],"ham":true,"tags":["atracurium","other","atralex 25 mg/2.5 ml & 50 mg/5 ml"]},{"id":12,"name":"Atropine","category":"antidote","brand":"Acipan 1 mg/ml","diluent":"NS","reconstitution":["Not required"],"dilution":["Continuous IV infusion","• Dilute 8 mg in 100 ml diluent"],"administration":["SC, IM, Slow IV","Continuous IV infusion (for organophosphate poisoning)","• Administer at a rate of 0.02 – 0.08 mg/kg/hr (0.25 - 1 ml/kg/hr)"],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":["• Not to be added to any IV infusion solutions for administration","• Monitor closely for sign and symptoms of anaphylaxis","• Protect from light"],"ham":false,"tags":["atropine","antidote","acipan 1 mg/ml"]},{"id":13,"name":"Azithromycin","category":"antibiotic","brand":"Azee 500 mg","diluent":"NS, D5 or lactated Ringer’s solution","reconstitution":["Reconstitute with pre-packed diluent or reconstitute 500 mg vial with 4.8 ml WFI to yield 100 mg/ml"],"dilution":["Dilute reconstituted solution with 250 ml diluent (2 mg/ml) or 500 ml diluent (1 mg/ml)"],"administration":["IV infusion","• 500 ml (concentration: 1mg/ml): Administer over 3 hr","• 250 ml (concentration: 2 mg/ml): Administer over 1 hr"],"calculation":[],"storage":{"recon":"24 hr","dil":"24 hr 7 days"},"remarks":["• Should not be given as bolus or IM injection","• Do not mix with or infuse through the same IV line as other additives or drugs","• For IV infusion should be infused over not less than 60 min"],"ham":false,"tags":["azithromycin","antibiotic","azee 500 mg"]},{"id":14,"name":"Benzylpenicillin","category":"antibiotic","brand":"Benzyl Penicillin for Injection BP 1 MIU (600 mg) and 5 MIU (3 g)","diluent":"NS, D5","reconstitution":["• Reconstitute 1 MIU vial with 2 ml or more WFI immediately before use","• Reconstitute 5 MIU vial with 10 ml or more WFI immediately before use"],"dilution":["IV infusion","• Further dilute in 50 – 100 ml diluent","Continuous IV infusion","• Further dilute in 1000 – 2000 ml diluent"],"administration":["IM","• At upper outer quadrant of the buttock","IV infusion","• Administer over 30 min – 1 hr or 1 – 2 hr","Continuous IV infusion","• Administer over 24 hr","• Preferred for administration of large doses"],"calculation":[],"storage":{"recon":"2 days 6 days"},"remarks":["• Too rapid infusion may cause electrolyte imbalance or seizures","• Do not use plastic containers in series connections as it could result in air embolism due to residual air","being drawn from primary container before administration of fluid from secondary ends"],"ham":false,"tags":["benzylpenicillin","antibiotic","benzyl penicillin for injection bp 1 miu (600 mg) and 5 miu (3 g)"]},{"id":15,"name":"Bumetanide","category":"other","brand":"Burinex 2 mg/4 ml","diluent":"D5, NS, lactated Ringer’s solution","reconstitution":["Not required"],"dilution":["IV infusion, Continuous IV infusion","• Dilute 2 – 5 mg in 500 ml of diluent"],"administration":["Slow IV, IM","• Administer 1 – 2 mg slowly over 1 – 2 min","IV infusion","• Administer over 30 – 60 min","Continuous IV infusion","• Administer at a rate of 0.5 – 2 mg/hr"],"calculation":[],"storage":{"dil":"24 hr"},"remarks":["• Light sensitive: discoloration may occur when exposed to light"],"ham":true,"tags":["bumetanide","other","burinex 2 mg/4 ml"]},{"id":16,"name":"Bupivacaine Heavy","category":"other","brand":"Bupitroy Heavy 0.5 % w/v (20 mg/4 ml), Marcaine Spinal Heavy 0.5 % w/v (20 mg/4 ml)","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IT"],"calculation":[],"storage":{},"remarks":["• Use immediately after opening the ampoule."],"ham":true,"tags":["bupivacaine heavy","other","bupitroy heavy 0.5 % w/v (20 mg/4 ml), marcaine spinal heavy 0.5 % w/v (20 mg/4 ml)"]},{"id":17,"name":"Bupivacaine HCl Plain","category":"other","brand":"Pivakan 0.5% w/v (100 mg/20 ml), Marcain (100 mg/20 ml)","diluent":"NS","reconstitution":["Not required"],"dilution":["Not required"],"administration":["Spinal anaesthesia for surgery","• 2 – 4 ml injected into interspace","Postoperative analgesia","• Intermittent epidural: Infuse 4 – 8 ml at rate of 1 – 2 ml/hr","• Continuous epidural: Dilute Pivakan 0.5% Plain to 0.125% and infuse at rate of 15 ml/hr","Analgesia in labour","• 6 – 12 ml for moderate or complete block"],"calculation":[],"storage":{},"remarks":["• For single use only and discard any remaining portion"],"ham":true,"tags":["bupivacaine hcl plain","other","pivakan 0.5% w/v (100 mg/20 ml), marcain (100 mg/20 ml)"]},{"id":18,"name":"Cefazolin","category":"other","brand":"Cefazolin Sandoz® 1 g","diluent":"NS, WFI, D5, D5LR, QSD5, HSD5, NSD5, D10","reconstitution":["Slow IV, IV infusion","• Reconstitute with 4 ml of WFI or NS"],"dilution":["IV infusion","• Dilute in 50 – 100 ml diluent"],"administration":["IM","Slow IV","• Administer over 3 – 5 min","IV infusion","• Administer doses > 1 g over 20 – 30 min"],"calculation":[],"storage":{"recon":"Use immediately","dil":"Use immediately"},"remarks":["• Do not mix in same infusion with Aminoglycoside (might inactivate both drugs)"],"ham":false,"tags":["cefazolin","other","cefazolin sandoz® 1 g"]},{"id":19,"name":"Cefepime","category":"other","brand":"Forpar 1 g","diluent":"NS, D5, D10, lactated Ringer’s solution","reconstitution":["IV infusion","• Reconstitute with provided solvent"],"dilution":["IV infusion","• Dilute in 50 or 100 ml of diluent (final concentration: 1 – 40 mg/ml)."],"administration":["IV infusion","• Administer over 30 min","IM"],"calculation":[],"storage":{"recon":"24 hr 7 days","dil":"24 hr 7 days"},"remarks":["• Drug is compatible at concentration of 1 – 40 mg/ml when mixed with diluents","• Do not mix with Ampicillin, Metronidazole, Aminoglycosides or Aminophylline"],"ham":false,"tags":["cefepime","other","forpar 1 g"]},{"id":20,"name":"Cefoperazone","category":"antibiotic","brand":"Bicafar 500 mg, 1000 mg, 2000 mg","diluent":"NS, D5, D10, lactated Ringer’s solution","reconstitution":["Reconstitute with 5 ml of D5, NS, D10, WFI"],"dilution":["Slow IV","• Dilute reconstituted solution with 20 – 100 ml diluent","IV Infusion","• Dilute the reconstituted solution with 20 – 100 ml diluent","IM","• WFI should be used when preparing Cefoperazone. However, when concentration of more than 250","mg/ml a lidocaine solution should be used","Vial (g) Final Concentration","(mg/ml)","Step 1: Volume of WFI","(ml)","Step 2: Volume of 2%","Lidocaine (ml)","0.5 250","1.3","0.9","0.4","0.3","1 250","2.6","1.8","0.9","0.6","2 250","5.2","3.7","1.8","1.2"],"administration":["IV Infusion","• Administer over 15 min – 1 hr","Slow IV","• Administer over 3 – 5 min","IM"],"calculation":[],"storage":{"recon":"24 hr 5 days"},"remarks":["• Cefoperazone is incompatible with aminoglycosides, perphenazine or pethidine hydrochloride","• When given by IM, inject into large muscle mass of gluteus maximum or anterior thigh"],"ham":false,"tags":["cefoperazone","antibiotic","bicafar 500 mg, 1000 mg, 2000 mg"]},{"id":21,"name":"Cefoperazone-Sulbactam","category":"antibiotic","brand":"Cefobactam 1 g","diluent":"WFI, D5, NS, lactated Ringer’s solution","reconstitution":["Reconstitute with 3.4 ml WFI, D5 or NS"],"dilution":["IM","• Dilute with Lidocaine HCl 2% to yield solutions containing up to 250 mg Cefoperazone and 125 mg","Sulbactam/ml in approximately a 0.5% Lidocaine HCl solution","IV infusion","• Dilute to 20 ml with the same diluent (maximum concentration: 125 mg sulbactam/ml)"],"administration":["IM","• Administer undiluted","IV bolus","• Administer over at least 3 min","IV infusion","• Administer over 15 – 60 min"],"calculation":[],"storage":{"recon":"24 hr"},"remarks":[],"ham":false,"tags":["cefoperazone-sulbactam","antibiotic","cefobactam 1 g"]},{"id":22,"name":"Cefotaxime","category":"other","brand":"Rekaxime 500 mg & 1000 mg Injection, Cefotaxime 1 g Injection","diluent":"WFI, NS, D5 , D10 (for short infusion), NSD5 , HS, lactated Ringer’s solution","reconstitution":["Reconstitute 500 mg vial with 2 ml of WFI or 1000 mg vial with 4 ml of diluent"],"dilution":["IV infusion","• Dilute in 40 – 100 ml diluent"],"administration":["IV bolus","• Administer over 3 – 5 min","IV infusion","• Administer over 20 – 60 min","IM","• Inject deep into the gluteus muscle"],"calculation":[],"storage":{"recon":"24 hr 10 days (< 5°C)","dil":"24 hr 5 days"},"remarks":["• Do not use diluents with pH above 7.5 (eg. Sodium Bicarbonate)","• Doses given over less than 1 min have caused life threatening arrhythmias","• If daily dose exceeds 2 g of cefotaxime, IV injection is to be preferred","• Incompatible with hetastarch sodium chloride"],"ham":false,"tags":["cefotaxime","other","rekaxime 500 mg & 1000 mg injection, cefotaxime 1 g injection"]},{"id":23,"name":"Ceftazidime","category":"antibiotic","brand":"Cefatum Injection 1g, 2g","diluent":"NS, D5, Sodium Lactate Solution, Hartmann’s Solution","reconstitution":["Slow IV, IV infusion","• Reconstitute with 10 ml of WFI"],"dilution":["IV infusion","• Dilute in 100 ml diluent"],"administration":["IM (doses up to 1 g)","• Administer undiluted","Slow IV","• Administer over 3 – 5 min into large veins and rotate injection sites","IV infusion","• Administer over 30 min"],"calculation":[],"storage":{"recon":"12 hr / 6 hr (in lignocaine) 7 days / 4 days (in lignocaine)","dil":"12 hr (conc. up to 40 mg/ml) 7 days (conc. up to 40 mg/ml)"},"remarks":["• Must not be mixed with sodium bicarbonate solution"],"ham":false,"tags":["ceftazidime","antibiotic","cefatum injection 1g, 2g"]},{"id":24,"name":"Ceftriaxone","category":"antibiotic","brand":"Unocef Injection 250 mg, 500 mg, 1000 mg","diluent":"NS, D5","reconstitution":["IM","• WFI, NS, D5, Bacteriostatic water + 0.9% Benzyl alcohol, 1% Lidocaine solution (without Epinephrine)","Vial dosage size","Amount of diluent to be added","250 mg/ml 350 mg/ml","250 mg 0.9 ml -","500 mg 1.8 ml 1.0 ml","1000 mg 3.6 ml 2.1 ml","IV","• WFI, NS, D5, D10, NSD5, HSD5","Vial dosage size Amount of diluent to be added","250 mg 2.4 ml","500 mg 4.8 ml","1000 mg 9.6 ml"],"dilution":["IV infusion","• Dilute to 50 – 100 ml with diluent"],"administration":["IM","• Administer deep IM into large muscle mass","IV infusion","• Administer over 30 min"],"calculation":[],"storage":{},"remarks":["• Do not use diluents containing calcium, such as Ringer’s solution or Hartmann’s solution, to reconstitute","Ceftriaxone"],"ham":false,"tags":["ceftriaxone","antibiotic","unocef injection 250 mg, 500 mg, 1000 mg"]},{"id":25,"name":"Cefuroxime","category":"other","brand":"Anikef 750 mg & 1500 mg","diluent":"WFI , D5, NS","reconstitution":["IM","• Reconstitute 750 mg with 3 ml WFI","IV","• Reconstitute 750 mg with 6 ml WFI","• Reconstitute 1500 mg with 15 ml WFI"],"dilution":["IV infusion","• Dilute reconstituted solution with 50 ml"],"administration":["IV bolus","• Administer over 3 – 5 min","IV infusion","• Administer over 15 min to 1 hr","IM (deep)"],"calculation":[],"storage":{"recon":"5 hr 48 hr","dil":"24 hr 7 days"},"remarks":["• Incompatible with Sodium Bicarbonate injection","• Incompatible with aminoglycosides","• A dose of 1.5 g injected IM can be divided into 2 injection sites."],"ham":false,"tags":["cefuroxime","other","anikef 750 mg & 1500 mg"]},{"id":26,"name":"Chlorpheniramine","category":"other","brand":"Primat 10 mg/ml (ampoule), Primat 100 mg/10 ml (vial)","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["SC, IM","Slow IV","• Administer slowly over 1 minute"],"calculation":[],"storage":{},"remarks":["• After opening (10 ml vial) stable up to 4 weeks if refrigerated","• If rapid effect is desired, IV route is recommended."],"ham":false,"tags":["chlorpheniramine","other","primat 10 mg/ml (ampoule), primat 100 mg/10 ml (vial)"]},{"id":27,"name":"Chlorpromazine","category":"other","brand":"Largactil 25 mg/ml Injection","diluent":"NS","reconstitution":["Not required"],"dilution":["Slow IV","• Dilute to 1 mg/ml with diluent","IV infusion","• Dilute 25 – 50 mg in 500 – 1000 ml diluent"],"administration":["Slow IV","• Administer at 1 mg/min (adults) & 2 mg/min (children)","IV infusion","• Slow infusion (max rate: 1 mg/min)","Deep IM"],"calculation":[],"storage":{},"remarks":["• Do not inject subcutaneously","• IV infusion is recommended for intractable hiccups only","• To reduce the risk of hypotension, patients receiving IV Chlorpromazine must remain lying down during","and 30 minutes after the injection."],"ham":false,"tags":["chlorpromazine","other","largactil 25 mg/ml injection"]},{"id":28,"name":"Ciprofloxacin","category":"antibiotic","brand":"Ificipro Injection 200 mg/100 ml","diluent":"NS, Ringer’s solution, lactated Ringer’s solution, D5, D10, QSD5, HSD5","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IV infusion","• Administer over 60 min"],"calculation":[],"storage":{},"remarks":["• Slow infusion into a large vein will minimize patient discomfort and reduce the risk of venous irritation.","• Too rapid IV infusion increases risk of anaphylaxis and other adverse reactions.","• The infused solution can be infused either directly or after mixing with other compatible infusion","solutions.","• Do not add other drugs or solutions to premixed containers."],"ham":false,"tags":["ciprofloxacin","antibiotic","ificipro injection 200 mg/100 ml"]},{"id":29,"name":"Clindamycin","category":"antibiotic","brand":"Dalacin C 300 mg/2 ml","diluent":"NS, D5, lactated Ringer’s solution","reconstitution":["Not required"],"dilution":["IV infusion","• 300 – 600 mg: Dilute in 50 ml diluent","• 900 mg: Dilute in 50 – 100 ml diluent","• 1200 mg: Dilute in 100 ml diluent","• Maximum final concentration: 18 mg/ml"],"administration":["IV infusion","• Administer over at least 10 – 60 min. Max rate: 30 mg/min (do not exceed 1200 mg/hr).","IM","• Deep IM, rotate sites"],"calculation":[],"storage":{"dil":"24 hr"},"remarks":["• Single IM injections of greater than 600 mg are not recommended","• IV administration should not be given undiluted nor as IV bolus","• Too-rapid infusion may cause severe hypotension and cardiac arrest."],"ham":false,"tags":["clindamycin","antibiotic","dalacin c 300 mg/2 ml"]},{"id":30,"name":"Cloxacillin","category":"antibiotic","brand":"Cloxacillin Sodium 250mg & 500mg","diluent":"NS, D5","reconstitution":["IM","• 250mg reconstitute with 1.9 ml WFI (to make 2.0 ml 125 mg/ml solution)","• 500mg reconstitute with 1.7 ml WFI (to make 2.0 ml 250 mg/ml solution)","IV","• 250mg reconstitute with 4.9 ml WFI (to make 5.0 ml 50 mg/ml solution)","• 500mg reconstitute with 4.8 ml WFI (to make 5.0 ml 100 mg/ml solution)"],"dilution":["IV infusion","• Dilute 1 vial to 125 – 250 ml diluent","Continuous IV Infusion","• Dilute dose ≤ 500 mg with 250 ml diluent and dose > 500 mg with 500 ml diluent","• Maximum concentration 2 mg/ml"],"administration":["IM","Slow IV","• Administer the reconstituted solution over at least 3 – 5 min","IV infusion","• Administer over 60 min","Continuous IV infusion","• Administer over 6 – 12 hr"],"calculation":[],"storage":{"recon":"Use immediately","dil":"24 hr"},"remarks":[],"ham":false,"tags":["cloxacillin","antibiotic","cloxacillin sodium 250mg & 500mg"]},{"id":31,"name":"Cobra Antivenin (Purified)","category":"antidote","brand":"Cobra Antivenin (Purified Equine Immunoglobulin)","diluent":"NS, D5","reconstitution":["Reconstitute with provided solvent or 10 ml WFI"],"dilution":["Dilute the reconstituted antivenom with 5 – 10 ml/kg of diluent for children or 250 – 500 ml diluent for","adult"],"administration":["IV infusion","• Initial dose is 100 ml (10 vials) for systemic envenoming","• Administer at 1 – 2 ml/min over 10 – 15 min. If no reaction, complete the infusion at a rate 5 – 10","ml/min less than 1 hr","• Subsequent dose can be given every 1 – 2 hr according to clinical signs and symptoms."],"calculation":[],"storage":{},"remarks":["• Adults and children require the same dose of antivenin as adults."],"ham":true,"tags":["cobra antivenin (purified)","antidote","cobra antivenin (purified equine immunoglobulin)"]},{"id":32,"name":"Dexamethasone","category":"other","brand":"Penatone 8 mg/2 ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute with 50 ml diluent or dilute to a concentration of 0.5 mg/ml"],"administration":["Slow IV bolus","• Administer undiluted over less than 1 min","IV infusion","• Administer over 5 – 15 min","IM","• Administer undiluted","Intra-articular, intralesional and soft tissue injection"],"calculation":[],"storage":{"dil":"24 hr"},"remarks":["• In shock and idiopathic thrombocytopenic purpura , use only the IV route.","• For neonate (especially in premature infant), use preservative free solution for further dilution"],"ham":false,"tags":["dexamethasone","other","penatone 8 mg/2 ml"]},{"id":33,"name":"Dexmedetomidine","category":"sedation","brand":"Precedex 200 mcg/2 ml","diluent":"NS","reconstitution":["Not required"],"dilution":["Dilute 1 vial (2 ml) with 48 ml of diluent (concentration: 4 mcg/ml)"],"administration":["IV infusion","• ICU Sedation"," Intiation: administer at 1 mcg/kg over 10 min"," Maintenance: administer at 0.2 – 0.7 mcg/kg/hr (0.05 – 0.18 ml/kg/hr)","• Procedural Sedation"," Initiation: administer at 0.5 – 1 mcg/kg/hr (0.13 – 0.25 ml/kg/hr)"," Maintenance: administer at 0.2 – 1 mcg/kg/hr (0.05 – 0.25 ml/kg/hr)"],"calculation":[],"storage":{},"remarks":["• Do not infuse longer than 24 hr","• Should not be co-administered with blood or plasma ."],"ham":true,"tags":["dexmedetomidine","sedation","precedex 200 mcg/2 ml"]},{"id":34,"name":"Diazepam","category":"sedation","brand":"DBL® Diazepam 10 mg/2 ml Injection","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["Not required"],"administration":["Slow IV","• Administer at a rate not exceeding 5 mg/min (adults) or at least 3 min for each 0.25 mg/kg (children)"],"calculation":[],"storage":{},"remarks":["• Avoid administration by dilution or mixture with IV fluids or other drugs","• Diazepam may precipitate out of IV solutions and adsorbs to the plastic of IV bags and tubing. Where","the administration of diazepam by IV infusion is indicated, a minimum volume 250 ml of diluent should","be used. Amount of Diazepam added should not exceed 20 mg","• Do not use small veins such as those on the dorsum of the hand or wrist. Large lumen vessel is","recommended such as antecubital vein."],"ham":true,"tags":["diazepam","sedation","dbl® diazepam 10 mg/2 ml injection"]},{"id":35,"name":"Diclofenac","category":"other","brand":"Dicloran Injection 25 mg/3 ml","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IM only","• Administer undiluted","• Inject deep into the gluteus muscle","• If more than one injection needed, inject into different sites with interval of a few hours"],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":["• Not suitable for children use"],"ham":false,"tags":["diclofenac","other","dicloran injection 25 mg/3 ml"]},{"id":36,"name":"Digoxin","category":"cardiac","brand":"Lanoxin Injection 500 mcg/2 ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute with a 4-fold or greater volume of diluent. Max concentration is 62.5 mcg/ml","• Dilute 1 ampule (0.5 mg) in 50 ml diluent"],"administration":["Slow IV","• Administer over 5 min or longer (undiluted)","IV infusion","• Administer over 10 – 20 min"],"calculation":[],"storage":{"dil":"48 hr"},"remarks":["• Dilution with less than 4 fold of volume of diluent could lead to precipitation of Digoxin","• Rapid injection is not recommended as it may cause systemic and coronary arteriolar constriction","• Intramuscular route is not recommended as it is painful and associated with muscle necrosis."],"ham":true,"tags":["digoxin","cardiac","lanoxin injection 500 mcg/2 ml"]},{"id":37,"name":"Dobutamine","category":"vasopressor","brand":"Mobitil injection 250 mg/20 ml","diluent":"NS, D5, NSD5, HSD5, D10, D5 in lactated Ringer’s","reconstitution":["Not required"],"dilution":["Dilute to at least 50 ml diluent (maximum concentration: 10 mg/ml)","• Dilute 250 mg Dobutamine in 50 ml diluent (concentration: 5 mg/ml)","• Dilute 500 mg Dobutamine in 50 ml diluent (concentration: 10 mg/ml)"],"administration":["Continuous IV infusion","• Dose: 2.5 – 10 mcg/kg/min; frequently doses up to 20 mcg/kg/min (max: 40 mcg/kg/min)","• Rate of infusion: As per calculation above"],"calculation":["Eg. Doctor ordered IV Dobutamine 2.5 mcg/kg/min. Patient’s weight is 70 kg. What is the infusion rate?","1. Determine dose (mg/hr) = Dose (mcg/kg/min) x BW (kg) x 60 min/hr","1000 mcg/mg","= 2.5 x 70 x 60 = 10.5 mg/hr","2. Determine concentration (mg/ml) = 5 mg/ml (if dilute 250 mg in 50 ml diluent)","3. Calculate infusion rate (ml/hr) = Dose (mg/hr) = 10.5 = 2.1 ml/hr","Concentration (mg/ml) 5"],"storage":{"dil":"24 hr"},"remarks":["• Incompatible with sodium bicarbonate injection or any other strongly alkaline solutions.","• Solution may exhibit pink colour (if present, will increase with time). The colour change is due to slight","oxidation of drug but there is no significant loss of potency."],"ham":true,"tags":["dobutamine","vasopressor","mobitil injection 250 mg/20 ml"]},{"id":38,"name":"Dopamine","category":"vasopressor","brand":"Loxin Injection 200 mg/5 ml","diluent":"NS, D5, NSD5, HSD5, lactated Ringer’s solution, sodium lactate solution (1/6 molar)","reconstitution":["Not required"],"dilution":["Dilute to 250 – 500 ml diluent, to give final concentration as such:","• 250 ml dilution: 800 mcg/ml of Dopamine (0.8 mg/ml)","• 500 ml dilution: 400 mcg/ml of Dopamine (0.4 mg/ml)","Minimal dilution:","• Single strength: Dilute 200 mg with 50 ml of NS or D5 (4 mg/ml)","• Double strength: Dilute 400 mg with 50 ml of NS or D5 (8 mg/ml)","• For patients with fluid retention: Dilute 200 mg in 50 ml (concentration: 4 mg/ml)"],"administration":["Continuous IV infusion","• Dose: 2.5 mcg/kg/min; max dose 20 mcg/kg/min","• Rate of infusion: As per calculation above"],"calculation":["Eg. Doctor ordered IV Dopamine 5 mcg/kg/min. Patient’s weight is 60 kg. What is the infusion rate?","1. Determine dose (mg/hr) = Dose (mcg/kg/min) x BW (kg) x 60 min/hr","1000 mcg/mg","= 5 x 60 x 60 = 18 mg/hr","2. Determine concentration (mg/ml) = 4 mg/ml (if single strength dilution is used)","3. Calculate infusion rate (ml/hr) = Dose (mg/hr) = 18 = 4.5 ml/hr","Concentration (mg/ml) 4"],"storage":{"dil":"24 hr"},"remarks":["• Administer into central line","• Incompatible with sodium bicarbonate or other alkaline solutions as this inactivates drug","• Loading dose or bolus injection are not recommended"],"ham":false,"tags":["dopamine","vasopressor","loxin injection 200 mg/5 ml"]},{"id":39,"name":"Enoxaparin","category":"thrombolytic","brand":"Clexane 2000 IU/0.2 ml, 4000 IU/0.4 ml, 6000 IU/0.6 ml prefilled syringe","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["SC","For STEMI:","• (< 75 years): administer as 30 mg IV bolus then SC 1 mg/kg BD","• (≥ 75 years): no bolus, administer SC 0.75 mg/kg BD"],"calculation":[],"storage":{},"remarks":["• Not for IM injection","• For IV bolus, administer through existing IV line. Flush IV line with NS or D5 before and after IV bolus","administration to clear port of drug."],"ham":false,"tags":["enoxaparin","thrombolytic","clexane 2000 iu/0.2 ml, 4000 iu/0.4 ml, 6000 iu/0.6 ml prefilled syringe"]},{"id":40,"name":"Ephedrine","category":"vasopressor","brand":"CCMD Ephedrine HCl 30 mg/ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["Slow IV","• Dilute to a concentration of 5 or 10 mg/ml"],"administration":["IM, SC, Slow IV"],"calculation":[],"storage":{},"remarks":["• Care should be taken to avoid extravasation, may result in tissue necrosis and sloughing"],"ham":true,"tags":["ephedrine","vasopressor","ccmd ephedrine hcl 30 mg/ml"]},{"id":41,"name":"Esmolol","category":"cardiac","brand":"Esocard 100 mg/10 ml","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IV only","• Supraventricular tachycardia: Infuse loading dose (500 mcg/kg/min) over 1 mi n followed by a 4 min","maintenance infusion of required dose (50 mcg/kg/min) (max dose: 200 mcg/kg/min for 24 – 48 hr)","• Sinus tachycardia or hypertension: Initially, administer 80 mg (1 mg/kg) by IV bolus over 30 sec; then if","needed, 150 mcg/kg/min by IV infusion to a maximum of 300 mcg/kg/min"],"calculation":[],"storage":{"dil":"24 hr 24 hr"},"remarks":["• Incompatible: NaHCO3 (5%)","• Avoid infusions (concentration > 10mg/ml) into small veins or use of butterfly catheters (cause","thrombophlebitis)","• Do not stop abruptly, possibility of withdrawal effect","• Intended for short-term use, not longer than 48 hours"],"ham":false,"tags":["esmolol","cardiac","esocard 100 mg/10 ml"]},{"id":42,"name":"Esomeprazole","category":"other","brand":"Nexium 40 mg","diluent":"NS, D5, Ringer’s Solution","reconstitution":["Reconstitute with 5 ml of diluent"],"dilution":["IV infusion, Continuous IV infusion","• Dilute reconstituted solution (1 or 2 vials) with 100 ml of diluent"],"administration":["IV bolus","• Administer over 3 min","IV infusion","• Administer over 10 – 30 min","Continuous IV infusion","• Administer at 8 mg/hr"],"calculation":[],"storage":{"recon":"12 hr (NS or Ringer’s), 6 hr (D5)"},"remarks":["• The reconstituted solution for infusion is clear and colourless to very slightly yellow. Do not use if the","solution is not clear"],"ham":false,"tags":["esomeprazole","other","nexium 40 mg"]},{"id":43,"name":"Etomidate","category":"sedation","brand":"Etomidate® Lipuro 20 mg/10 ml","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["Slow IV","• Administer slowly over 30 – 60 sec and in fractions if necessary"],"calculation":[],"storage":{},"remarks":["• Avoid intra-arterial injection (causes necrosis). Paravenous injection causes strong pain.","• In patients with manifest epilepsy or with an increased tendency to convulsions, Etomidate should be","injected quickly, i.e. within a few seconds, in order to avoid too slow diffusion of Etomidate into the","brain.","• Premedication should be given in order to avoid occurrence of myocloni. Benzodiazepines such as","Diazepam may be injected intramuscularly about 1 hour or IV 10 min prior to administration of","Etomidate.","• Solution is highly irritating, avoid administration into small veins.","• Too rapid administration may cause hypotension.","• Monitor infusion site closely for potential vein irritation."],"ham":true,"tags":["etomidate","sedation","etomidate® lipuro 20 mg/10 ml"]},{"id":44,"name":"Fentanyl","category":"sedation","brand":"Talgesil Injection 0.1 mg/2 ml","diluent":"NS, WFI","reconstitution":["Not required"],"dilution":["Slow IV","• Dilute with 5 ml of diluent"],"administration":["IM","• Administer undiluted","Slow IV","• Administer over 3 – 5 min"],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":["• Rapid infusion may cause severe respiratory distress and apnoea"],"ham":true,"tags":["fentanyl","sedation","talgesil injection 0.1 mg/2 ml"]},{"id":45,"name":"Flumazenil","category":"antidote","brand":"Flumazenil-hameln 0.5 mg/5 ml injection","diluent":"NS, D5, lactated Ringer’s solution","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute 10 – 50 ml Flumazenil in 500 ml diluent (concentration: 2 – 10 mcg/ml)"],"administration":["IV bolus","• Administer undiluted over large vein through free-flowing IV solution over 15 – 30 sec.","(15 sec for reversal of conscious sedation and general anaesthesia and 30 sec for benzodiazepine","overdose)","IV infusion","• Rate of infusion: 0.1 – 0.4 mg/hr"],"calculation":[],"storage":{"dil":"24 hr 24 hr"},"remarks":["• If symptoms of overstimulation arise during the use of Flumazenil, then Diazepam or Midazolam may","be administered by slow intravenous injection","• Rapid injection of high doses (> 1 mg) of Flumazenil should be avoided in patients receiving chronic","treatment with benzodiazepines as this may cause withdrawal symptoms"],"ham":false,"tags":["flumazenil","antidote","flumazenil-hameln 0.5 mg/5 ml injection"]},{"id":46,"name":"Fondaparinux","category":"thrombolytic","brand":"Arixtra 2.5 mg/0.5 ml & 7.5 mg/0.6 ml Prefilled Syringe","diluent":"NS","reconstitution":["Not required"],"dilution":["IV infusion (for STEMI only)","• Dilute with 25 – 50 ml diluent"],"administration":["SC","IV infusion (for STEMI only)","• Administer over 2 min","IV bolus (for STEMI only)","• Initial dose IV push 2.5 mg, followed by SC 2.5 mg OD"],"calculation":[],"storage":{"recon":"Use immediately"},"remarks":["• Flush tubing with NS after infusion to ensure complete administration","• Not for IM administration"],"ham":true,"tags":["fondaparinux","thrombolytic","arixtra 2.5 mg/0.5 ml & 7.5 mg/0.6 ml prefilled syringe"]},{"id":47,"name":"Frusemide","category":"other","brand":"Akoset 20 mg/2 ml, Fusix 20 mg/2 ml","diluent":"NS, D5, lactated Ringer’s solution (high dose infusion)","reconstitution":["Not required"],"dilution":["IV infusion","• Use undiluted or dilute in diluent to a concentration of 1 mg/ml (maximum 10 mg/ml)"],"administration":["IM","Slow IV","• Administer at a rate of 20 – 40 mg/min , can be given slowly over 1 – 2 min","IV infusion","• Administer at maximum rate of 4 mg/min"],"calculation":[],"storage":{"dil":"24 hr"},"remarks":["• In children, for short term intermittent infusion max rate of 0.5 mg/kg/min, titrated to effect","• Do not mix with highly acidic solutions (pH below 5.5)"],"ham":false,"tags":["frusemide","other","akoset 20 mg/2 ml, fusix 20 mg/2 ml"]},{"id":48,"name":"Gentamicin","category":"antibiotic","brand":"Garasent 80 mg/2 ml Injection","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute in 100 – 200 ml of diluent (max concentration: 1 mg/ml)"],"administration":["IV infusion","• Administer 30 – 120 min","Slow IV","• Administer over 2 – 3 min","IM"],"calculation":[],"storage":{"dil":"48 hr 48 hr"},"remarks":[],"ham":false,"tags":["gentamicin","antibiotic","garasent 80 mg/2 ml injection"]},{"id":49,"name":"Glyceryl Trinitrate","category":"cardiac","brand":"Gitrinil Injection 50 mg/10 ml","diluent":"D5, NS","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute 50 mg in 500 ml diluent (100 mcg/ml)","• Dilute 50 mg in 250 ml diluent. Alternatively use 10 mg in 50 ml diluent (200 mcg/ml)","• Max concentration: 400 mcg/ml"],"administration":["IV infusion","• Initially administer 5 mcg/min, increase by 5 mcg/min every 3 – 5 min to 20 mcg/min","• If no response, increase by 10 mcg/min every 3 – 5 min to 20 mcg/min"],"calculation":["Eg. Doctor ordered IV GTN 5 mcg/min. What is the infusion rate?","1. Determine dose (mg/hr) = Dose (mcg/min) x 60 min/hr","1000 mcg/mg","= 5 x 60 = 0.3 mg/hr","2. Determine concentration (mg/ml) = 100 (mcg/ml) = 0.1 mg/ml","1000 (mcg/mg)","3. Calculate infusion rate (ml/hr) = Dose (mg/hr) = 0.3 = 3 ml/hr","Concentration (mg/ml) 0.1"],"storage":{"recon":"40 hr 7 days","dil":"40 hr 7 days"},"remarks":["• Not to be used undiluted","• Invert the glass parenteral bottle several times following admixture to assure uniform dilution","• Dilution and storage of GTN for IV infusion should be done only in glass parenteral solution bottles"],"ham":false,"tags":["glyceryl trinitrate","cardiac","gitrinil injection 50 mg/10 ml"]},{"id":50,"name":"Glycopyrrolate","category":"other","brand":"Glycopyrrolate Injection USP 200 mcg/ml","diluent":"D5, D10, HS, NS, Ringer’s injection","reconstitution":["Not required"],"dilution":["Slow IV","• May be administered undiluted or dilute in diluent"],"administration":["IM","Slow IV","• Give each 0.2 mg over 1 – 2 min","• For chronic paediatric uses, consider further dilution and infusing over 20 – 30 min"],"calculation":[],"storage":{"dil":"48 hr 48 hr"},"remarks":["• Do not mix in Barbiturates , Diazepam , or lactated Ringer’s Injection","• Not intended for neonates because it contains benzyl alcohol","• May be administered in the same syringe with neostigmine or pyridostigmine."],"ham":false,"tags":["glycopyrrolate","other","glycopyrrolate injection usp 200 mcg/ml"]},{"id":51,"name":"Granisetron","category":"other","brand":"Viatrinil 3 mg/3 ml Solution for Injection/Infusion, Kytron Solution For Injection/ Infusion 3 mg/3 ml","diluent":"IV bolus: NS IV infusion: NS, D5, Mannitol 10%, Hartmann’s Solution","reconstitution":["Not required"],"dilution":["IV bolus","• Chemotherapy-induced nausea and vomiting: Dilute 3 mg in 15 ml diluent","• Post-operative nausea and vomiting: Dilute 1 mg in 5 ml diluent","IV infusion","• Chemotherapy-induced nausea and vomiting: Dilute 3 mg in 20 – 50 ml diluent"],"administration":["IV bolus","• Administer over at least 30 sec","IV infusion","• Administer over 5 min"],"calculation":[],"storage":{"dil":"24 hr"},"remarks":["• Can be admixed with Dexamethasone injection"],"ham":false,"tags":["granisetron","other","viatrinil 3 mg/3 ml solution for injection/infusion, kytron solution for injection/ infusion 3 mg/3 ml"]},{"id":52,"name":"Haloperidol","category":"other","brand":"Manace 5 mg/ml Injection","diluent":"D5","reconstitution":["Not required"],"dilution":["IV bolus","• Dilute with diluent to a maximum concentration of 1 mg/ml"],"administration":["IV bolus","• Maximum rate: 5 mg/min","Can be given IM"],"calculation":[],"storage":{},"remarks":["• Subsequent doses may be given as often as half hourly for IV injections and one hourly for IM","injections. Total daily dose should not exceed 100 mg"],"ham":false,"tags":["haloperidol","other","manace 5 mg/ml injection"]},{"id":53,"name":"Hematopolyvalent Snake Antivenin","category":"antidote","brand":"Polyvalent Snake Antivenin 1 ml which contains: Russell’s Viper Venom (0.6mg), Green Pit Viper Venom (0.7mg), Malayan Pit Viper Venom (1.6mg)","diluent":"NS, D5","reconstitution":["Reconstitute with 10 ml of WFI"],"dilution":["Dilute the reconstituted antivenom with 5 – 10 ml/kg diluent for children or 250 – 500 ml diluent for adult"],"administration":["IV infusion","• Initial dose is 30 ml (3 vials)","• Administer at 1 – 2 ml/min over 10 – 15 min. If no reaction, complete the infusion at a rate of 5 – 10","ml/min within less than 1 hr. If active bleeding still persist, the second dose can be administered after 2","hr or earlier.","• Subsequent dose can be given every 6 hr according to clinical signs and symptoms."],"calculation":[],"storage":{"recon":"Use immediately","dil":"Use immediately"},"remarks":["• Gently swirl until serum become clear colourless or pale yellow liquid","• Observe for any anaphylaxis and delay serum sickness reactions.","• Skin test should be performed prior administration to avoid serious allergic reaction."],"ham":true,"tags":["hematopolyvalent snake antivenin","antidote","polyvalent snake antivenin 1 ml which contains: russell’s viper venom (0.6mg), green pit viper venom (0.7mg), malayan pit viper venom (1.6mg)"]},{"id":54,"name":"Heparin Sodium","category":"thrombolytic","brand":"Heparinol® 1000 IU/ml (5000 IU/5 ml), 5000 IU/ml (25,000 IU/5 ml)","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute 25,000 IU with 250 ml of diluent. Infuse via infusion pump."],"administration":["SC","IV slow bolus","• Administer over at least 1 min","IV infusion","• Administer over 4 – 24 hr depending on dosage and volume of infusion solution"],"calculation":[],"storage":{"dil":"28 days"},"remarks":["• Do not administer IM"],"ham":true,"tags":["heparin sodium","thrombolytic","heparinol® 1000 iu/ml (5000 iu/5 ml), 5000 iu/ml (25,000 iu/5 ml)"]},{"id":55,"name":"Heparinised Saline","category":"thrombolytic","brand":"Heparinol 10 IU/ml","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["10 – 50 IU flushed through catheter / cannula every 4 hr or as required."],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":[],"ham":false,"tags":["heparinised saline","thrombolytic","heparinol 10 iu/ml"]},{"id":56,"name":"Hydralazine","category":"other","brand":"Hydralazine HCl 20 mg/ml","diluent":"NS","reconstitution":["Reconstitute with 1 ml WFI or NS"],"dilution":["Slow IV","• Undiluted or dilute 5 – 10 mg with 10 ml diluent","IV infusion","• Dilute in 500 ml diluent"],"administration":["IM","• Administer undiluted","Slow IV","• Administer at a rate of 10 mg/min","IV infusion","• Administer at an initial rate of 200 – 300 mcg/min","• Maintenance flow rates must be determined individually and are usually within the range of 50 – 150","mcg/min."],"calculation":[],"storage":{"recon":"Use immediately Do not refrigerate","dil":"Use immediately Do not refrigerate"},"remarks":["• Use drug immediately after vial is opened. Any remainder should be discarded."],"ham":false,"tags":["hydralazine","other","hydralazine hcl 20 mg/ml"]},{"id":57,"name":"Hydrocortisone","category":"respiratory","brand":"Hydrocortisone 100 mg","diluent":"NS, D5","reconstitution":["Reconstitute with not more than 2 ml WFI"],"dilution":["IV infusion","• Dilute in 100 – 1000 ml of diluent"],"administration":["IM","Slow IV","• Administer over 30 sec for 100 mg dose; 10 min for 500 mg dose or higher","IV infusion","• Administer over 20 – 30 min"],"calculation":[],"storage":{"recon":"24 hr","dil":"4 hr"},"remarks":["• For IM administration, avoid injection into the deltoid muscle due to high incidence of subcutaneous","atrophy"],"ham":false,"tags":["hydrocortisone","respiratory","hydrocortisone 100 mg"]},{"id":58,"name":"Hyoscine","category":"other","brand":"Copan Injection 20 mg/ml","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IM","Slow IV","• Administer over at least 1 min. May be administered without dilution."],"calculation":[],"storage":{},"remarks":[],"ham":false,"tags":["hyoscine","other","copan injection 20 mg/ml"]},{"id":59,"name":"Ibuprofen","category":"other","brand":"Ibuprofen Injection 10 mg/2 ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["Preferably undiluted. May also be diluted to any suitable amount with diluent if necessary."],"administration":["IV infusion","• Administer over 15 min, preferably undiluted.","• If necessary, the injection volume may be adjusted with NS or D5 for infusion."],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":["• For intravenous use only."],"ham":false,"tags":["ibuprofen","other","ibuprofen injection 10 mg/2 ml"]},{"id":60,"name":"Imipenem-Cilastatin","category":"antibiotic","brand":"Tienam® 500 mg","diluent":"D5, NS","reconstitution":["Reconstitute with 10 ml diluent , repeat with an additional 10 ml of diluent to ensure complete transfer","of vial contents."],"dilution":["Dilute with 100 ml of diluent (max concentration: 5 mg/ml)"],"administration":["IV infusion","• Dose ≥ 750 mg: Administered at over 40 – 60 min","• Dose ≤ 500 mg: Administered at over 20 – 30 min"],"calculation":[],"storage":{"dil":"4 hr 24 hr"},"remarks":["• Administer only as slow IV infusion. Do not give by direct IV injection.","• To slow infusion rate if patient experienced nausea, vomiting, dizziness, or sweating."],"ham":false,"tags":["imipenem-cilastatin","antibiotic","tienam® 500 mg"]},{"id":61,"name":"Isoprenaline","category":"vasopressor","brand":"Isuprel™ 0.2 mg/ml, 1 mg/5 ml, Isoprenaline Hydrochloride Monico 0.2 mg/1 ml","diluent":"D5, NS","reconstitution":["Not required"],"dilution":["IM, SC, Intracardiac","• No further dilution required","IV bolus","• Dilute 1 ml with 10 ml diluent","IV infusion","• Adults with shock and hypo perfusion states:"," Dilute 5 ml (1 mg) in 500 ml of D5. Concentration up to 10x greater have been used when","limitation of volume is essential","• Adults with heart block, Adams-Stokes attacks and cardiac arrest:"," Dilute 10 ml (2 mg) in 500 ml of diluent"],"administration":["IM, SC, Intracardiac","IV bolus","• Adults with heart block, Adams-Stokes attacks and cardiac arrest:"," Administer 0.02 – 0.06 mg (1 – 3 ml of diluted solution)"," Subsequent administration: 0.01 – 0.2 mg (0.5 – 10 ml of diluted solution)","• Bronchospasm occurring during anaesthesia:"," Administer 0.01 – 0.02 mg (0.5 – 1 ml of diluted solution)"," Dose may be repeated when necessary","IV infusion","• Adults with shock and hypo perfusion states:"," Administer at 0.5 – 5 mcg/min (0.25 – 2.5 ml of diluted solution)"," Rates over 30 mcg/min have been used in advanced stages of shock. Rate should be adjusted based","on heart rate, central venous pressure, systemic blood pressure and urine flow. If heart rate > 110","bpm, it may be advisable to decrease or temporarily discontinue the infusion.","• Adults with heart block, Adams-Stokes attacks and cardiac arrest:"," Rate: Administer at 5 mcg/min. (1.25 ml of diluted solution per min)"],"calculation":[],"storage":{},"remarks":["• The usual route of administration is by IV infusion or IV bolus injection. In dire emergencies, the drug","may be administered by intracardiac injection. If time is not of the utmost importance, initial therapy","by IM or SC injection is preferred"],"ham":false,"tags":["isoprenaline","vasopressor","isuprel™ 0.2 mg/ml, 1 mg/5 ml, isoprenaline hydrochloride monico 0.2 mg/1 ml"]},{"id":62,"name":"Isosorbide Dinitrate","category":"cardiac","brand":"Isoket ® 10 mg/10 ml (0.1%)","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["Volume of diluent Concentration (mcg/ml)","5 x 10 ml ampoule 500 ml 100","10 x 10 ml ampoule 500 ml 200"],"administration":["IV infusion","• Administer as per prescribed dose (2 – 12 mg/hr, may increase to 20 mg/hr)"],"calculation":[],"storage":{},"remarks":["• Avoid use of PVC infusion containers, administration sets and in-line filters if possible. Rigid plastics, i.e.","polyethylene, polytetrafluoroethylene or polypropylene administration sets and syringes, should be","used if available."],"ham":false,"tags":["isosorbide dinitrate","cardiac","isoket ® 10 mg/10 ml (0.1%)"]},{"id":63,"name":"Ketamine","category":"sedation","brand":"Ketamine Fresenius 200 mg/20 ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute 1 ampoule (200 mg) with 180 ml of diluent (1 mg/ml)","• If fluid restriction required, dilute 1 ampoule (200 mg) with 80 ml of diluent (2 mg/ml) ]"],"administration":["Slow IV","• Administer over 60 seconds or at 0.5 mg/kg/min","IV infusion","• Administer at 1 – 5 mg/kg/hr","IM"],"calculation":[],"storage":{},"remarks":["• Do not mix with barbiturates or diazepam (precipitation may occur)"],"ham":true,"tags":["ketamine","sedation","ketamine fresenius 200 mg/20 ml"]},{"id":64,"name":"Levobupivacaine","category":"other","brand":"Chirocaine 5 mg/ml","diluent":"NS","reconstitution":["Not required"],"dilution":["Dilute 1 vial with 2 – 8 ml of diluent (concentration: 0.625 − 2.5 mg/ml)"],"administration":["Surgical Anesthesia","• Administer as epidural, intrathecal, peripheral nerve block, local infiltration or peribulbar block in","ophthalmic surgery","Pain Management","• Administer as continuous epidural infusion, single or multiple bolus administration"],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":["• May not be compatible with alkaline solutions having pH greater than 8.5","• Compatible with saline solutions containing morphine, fentanyl and clonidine","• Use adequate test dose (3 – 5 ml) of short-acting local anaesthetic solution containing epinephrine","prior induction of complete nerve block","• Avoid rapid injection of a large volume of local anaesthetic solution"],"ham":true,"tags":["levobupivacaine","other","chirocaine 5 mg/ml"]},{"id":65,"name":"Levofloxacin","category":"antibiotic","brand":"Glevo I.V 500 mg/100 ml","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IV infusion","• Administer slowly over a period of not less than 60 or 90 min, depending on the dosage"," 250 – 500 mg: administer over 60 min"," 750 mg: administer over 90 min"],"calculation":[],"storage":{},"remarks":["• Not for IM, intrathecal, intraperitoneal or SC administration","• Avoid rapid or bolus IV administration as this may cause severe hypotension","• Maintain adequate hydration of patient to prevent crystalluria."],"ham":false,"tags":["levofloxacin","antibiotic","glevo i.v 500 mg/100 ml"]},{"id":66,"name":"Magnesium Sulfate","category":"electrolyte","brand":"DBL Magnesium Sulfate Concentrated Injection 2.465 g/5 ml (10 mmol/5 ml)","diluent":"NS, lactated Ringer’s solution, D5, NSD5","reconstitution":["Not required"],"dilution":["IM","• Administer undiluted or dilute 1 ampoule with 5 ml diluent (max concentration: 25 – 50% of Mg for","adult, 20% of Mg for infants or children)","Slow IV, IV infusion","• Dilute 1 ampoule by adding at least 7.5 ml of diluent (max concentration: 20% of Mg)"],"administration":["IM","• Administer not to exceed 3 ml/min","Slow IV","• Administer not faster than 150 mg/min; may administer over 1 – 2 min","IV infusion","• Administer over 2 – 4 hr, rate not to exceed 125 mg/kg/hr. Administer over 10 – 20 min for treatment","of severe asthma or torsades de pointes ventricular tachycardia"],"calculation":[],"storage":{"dil":"24 hr 24 hr"},"remarks":[],"ham":true,"tags":["magnesium sulfate","electrolyte","dbl magnesium sulfate concentrated injection 2.465 g/5 ml (10 mmol/5 ml)"]},{"id":67,"name":"Malayan Pit Viper Antivenin","category":"antidote","brand":"Malayan Pit Viper Antivenin","diluent":"NS, D5","reconstitution":["Reconstitute with provided diluent or 10 ml of WFI"],"dilution":["Dilute the reconstituted antivenom with 5 – 10 ml/kg of diluent for children or 250 – 500 ml diluent for","adult"],"administration":["IV infusion","• The initial dose is 30 ml (3 vials) for systemic envenoming","• Administer at 1 – 2 ml/min over 10 – 15 min","• If no reaction, complete the infusion at a rate of 5 – 10 ml/min within less than 1 hr","• Subsequent dose can be given every 6 hr according to the clinical signs & symptoms"],"calculation":[],"storage":{},"remarks":[],"ham":false,"tags":["malayan pit viper antivenin","antidote","malayan pit viper antivenin"]},{"id":68,"name":"Meropenem","category":"antibiotic","brand":"DBL Meropenem 500 mg & 1 g","diluent":"NS, D5","reconstitution":["Reconstitute each 500 mg of Meropenem with 10 ml of WFI"],"dilution":["IV infusion","• Further dilute with 50 – 200 ml diluent (Concentration: 1 – 20 mg/ml)"],"administration":["Slow IV","• Administer over 3 – 5 min","IV infusion","• Administer over 15 – 30 min","• Administer over 4 hr (extended infusion)"],"calculation":[],"storage":{"recon":"8 hr 24 hr","dil":"8 hr (NS), 3 hr (D5) 24 hr (NS), 14 hr (D5)"},"remarks":["• Extended infusion has been shown to improve the time the free drug remains above MIC that predicts","the killing characteristic of the antibiotic"],"ham":false,"tags":["meropenem","antibiotic","dbl meropenem 500 mg & 1 g"]},{"id":69,"name":"Methylene Blue","category":"antidote","brand":"Metiblo® 10 mg/ml","diluent":"D5","reconstitution":["Not required"],"dilution":["Not required.","However, may be diluted in 50 ml diluent to avoid local pain, especially in paediatric patients."],"administration":["Slow IV","• Administer over 5 min","IV infusion","• Diluted and administered over at least 5 – 30 min"],"calculation":[],"storage":{"recon":"Immediately"},"remarks":["• Do not administer by SC injection (risk of necrosis) or intrathecal injection (nerve damage)","• Intra-amniotic use is categorically contraindicated","• Do not mix with NS"],"ham":false,"tags":["methylene blue","antidote","metiblo® 10 mg/ml"]},{"id":70,"name":"Methylprednisolone","category":"other","brand":"Solu-MedrolTM 500 mg, 1 g","diluent":"NS, D5, NSD5","reconstitution":["Dilute with provided solvent","Vial (mg) Volume of solvent (ml)","500 7.8","1000 15.6"],"dilution":["IV infusion","• Dilute with 50 – 250 ml diluent"],"administration":["Slow IV","• Administer doses ≤ 250 mg over at least 5 min","IV infusion","• Administer doses > 250 mg over at least 30 min","IM"],"calculation":[],"storage":{"recon":"48 hr","dil":"48 hr"},"remarks":["• Administer separately from other drugs"],"ham":false,"tags":["methylprednisolone","other","solu-medroltm 500 mg, 1 g"]},{"id":71,"name":"Metoclopramide","category":"other","brand":"PULIN Injection ‘Yung Shin’ 10 mg/2 ml","diluent":"NS, NSD5, HSD5, lactated Ringer’s solution","reconstitution":["Not required"],"dilution":["• Dose less than 10 mg: no further dilution required","• Dose exceed 10 mg: dilute with 50 ml diluent"],"administration":["IM","Slow IV (doses < 10 mg)","• Administer over 2 min","IV infusion (doses > 10 mg)","• Administer over at least 15 min"],"calculation":[],"storage":{"dil":"24 hr in normal light and 48 hr"},"remarks":["• Avoid dose exceeding 0.5 mg/kg/day","• Contains benzyl alcohol and should be avoided in children less than two years of age. Not to be used in","neonates","• Not recommended for the first trimester of pregnancy"],"ham":false,"tags":["metoclopramide","other","pulin injection ‘yung shin’ 10 mg/2 ml"]},{"id":72,"name":"Metronidazole","category":"antibiotic","brand":"Metronol 0.5 % w/v Injection","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["Slow IV","• Administer over 30 – 60 min"],"calculation":[],"storage":{},"remarks":["• Should not be mixed with Cefamandole Nafate, Cefoxitin Sodium, Dextrose 10 % compound Sodium","Lactate injection and Penicillin G Potassium","• Do not use equipment containing aluminium, as solution may turn brownish","• Do not introduce additives into infusion"],"ham":true,"tags":["metronidazole","antibiotic","metronol 0.5 % w/v injection"]},{"id":73,"name":"Milrinone Lactate","category":"vasopressor","brand":"Primacor 10 mg/10 ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["Loading Dose","• May be given undiluted, or diluted to a total volume of 10 – 20 ml","Maintenance Dose","• Dilute 1 ampule (10 mg/10 ml) with 40 ml of diluent for a total volume of 50 ml","• Dilute 2 ampules (20 mg/20 ml) with 80 ml of diluent for a total volume of 100 ml","(final concentration: 200 mcg/ml)"],"administration":["Loading dose","• Administer slowly over 10 min","Maintenance dose (continuous infusion)","• Minimum infusion rate: 0.375 mcg/kg/min","• Standard infusion rate: 0.50 mcg/kg/min","• Maximum infusion rate: 0.75 mcg/kg/min","*refer to ‘Calculation’ for infusion rates in ml/hr"],"calculation":["Loading dose: 50 mcg/kg","Loading dose of Milrinone in ml(s)","Weight (kg) 30 40 50 60 70 80 90 100 110 120","Dose (mg) 150 200 250 300 350 400 450 500 550 600","ml 1.5 2.0 2.5 3.0 3.5 4.0 4.5 5.0 5.5 6.0","Maintenance dose: Infusion rate (ml/hr) using 200 mcg/ml concentration","Dose","(mcg/kg/min)","Patient Body Weight","30 40 50 60 70 80 90 100 110 120","0.375 3.4 4.5 5.6 6.8 7.9 9.0 10.1 11.3 12.4 13.5","0.400 3.6 4.8 6.0 7.2 8.4 9.6 10.8 12.0 13.2 14.4","0.500 4.5 6.0 7.5 9.0 10.5 12.0 13.5 15.0 16.5 18.0","0.600 5.4 7.2 9.0 10.8 12.6 14.4 16.2 18.0 19.8 21.6","0.700 6.3 8.4 10.5 12.6 14.7 16.8 18.9 21.0 23.1 25.2","0.750 6.8 9.0 11.3 13.5 15.8 18.0 20.3 22.5 24.8 27.0"],"storage":{"dil":"24 hr"},"remarks":["• Infusion rate should be adjusted according to haemodynamic and clinical response. Dosage should be","titrated to the maximum haemodynamic effect and should not exceed 1.13 mg/kg/day.","• Please refer to product leaflet for dosage adjustment in renally impaired patients.","• Do not administer through same IV line as frusemide or torsemide, as precipitate will form."],"ham":false,"tags":["milrinone lactate","vasopressor","primacor 10 mg/10 ml"]},{"id":74,"name":"Morphine Sulphate","category":"sedation","brand":"Morphine Sulphate Inj 10 mg/ml (Preservative free)","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV bolus","• Dilute 1 ampoule (10 mg/ ml) with 2 – 20 ml of diluent (c oncentration: 0.5 – 5 mg/ml). May also be","given undiluted.","IV infusion","• Dilute 1 ampoule (10 mg/ml) with 10 – 100 ml diluent (concentration: 0.1 – 1 mg/ml). Usual infusion","concentration: 1 mg/ml."],"administration":["IV bolus","• Administer 4 – 5 min","IV infusion","• Administer using infusion pump or PCA pump. Titrate dosage to provide adequate pain relief.","Can be given IM, SC, Intrathecal and Epidural"],"calculation":[],"storage":{"dil":"7 days 7 days"},"remarks":["• Repeated IM injections are not recommended due to painful administration, variable absorption and","lag time to peak effect.","• Repeated SC administration causes local tissue irritation, pain and induration."],"ham":true,"tags":["morphine sulphate","sedation","morphine sulphate inj 10 mg/ml (preservative free)"]},{"id":75,"name":"Moxifloxacin","category":"antibiotic","brand":"Avelox 400 mg/250 ml Injection","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IV infusion","• Administer over 60 min"],"calculation":[],"storage":{},"remarks":["• Do not administer by rapid or bolus IV injection","• If Moxifloxacin solution for infusion is to be given with another drug, each drug should be given","separately.","• When using same IV line to administer other drugs, flush line before and after infusion with compatible","IV solution (NS, D5).","• Do not refrigerate infusion solution."],"ham":false,"tags":["moxifloxacin","antibiotic","avelox 400 mg/250 ml injection"]},{"id":76,"name":"N-Acetylcysteine","category":"antidote","brand":"Hidonac 5 g/25 ml","diluent":"D5","reconstitution":["Not required"],"dilution":["IV infusion (for Paracetamol Poisoning and non-Paracetamol Acute Liver Failure)","• Please refer to"],"administration":["IV infusion (for Prevention of Contrast-Induced Nephropathy)","• Dilute 600 – 1200 mg in 50 – 100 ml NS","Diluent","D5","Administration & Infusion rate","IV infusion (for Paracetamol poisoning)","• 150 mg/kg in 200 ml D5 over 15 min, followed by","50 mg/kg in 500 ml D5 over 4 hr, then","100 mg/kg in 1000 ml D5 over 16 hr","IV infusion (for Prevention of Contrast-Induced Nephropathy)","• Administer over 30 – 60 min","IV infusion (for non-Paracetamol Acute Liver Failure)","• 150 mg/kg in D5 over 15 min, followed by","50 mg/kg in D5 over 4 hr, then","6.25 mg/kg/hr in D5 for 67 hr"],"calculation":[],"storage":{"dil":"24 hr"},"remarks":["• There are varying NAC regimes for prevention of contrast induced nephropathy, but the most","commonly used regime in a meta-analysis of 10 studies is 600 – 1200 mg BD for 2 days (this is the oral","tablet dose). It is important to note that the meta-analysis is inconclusive on the efficacy of NAC in","preventing contrast induced nephropathy.","• In the study on IV NAC for non-paracetamol acute liver failure, no specific dilution was recommended","for IV NAC. However, the dilution of IV NAC used for Paracetamol poisoning can be applied for this","indication (as recommended by product leaflet)."],"ham":false,"tags":["n-acetylcysteine","antidote","hidonac 5 g/25 ml"]},{"id":77,"name":"Naloxone","category":"antidote","brand":"Mapin 0.4 mg/ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV bolus","• Use undiluted or dilute 0.4 mg (1 ampoule) with 9 ml diluent to a total volume of 10 ml (40 mcg/ml)","IV infusion","• Dilute 2 mg (5 ampoules) in 500 ml of diluent (4 mcg/ml)"],"administration":["IV bolus","• Administer doses of 0.4 mg or less (undiluted) by direct injection over 15 sec or 30 sec","IV infusion","• As prescribed by doctor, titrated based on patient’s response.","IM, SC"],"calculation":[],"storage":{"dil":"24 hr"},"remarks":["• The most rapid onset is achieved by IV administration and is recommended in emergency situations."],"ham":false,"tags":["naloxone","antidote","mapin 0.4 mg/ml"]},{"id":78,"name":"Neostigmine","category":"other","brand":"Setisin Injection 2.5 mg/ml","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IV bolus","• Administer over 1 min","IM, SC"],"calculation":[],"storage":{},"remarks":[],"ham":false,"tags":["neostigmine","other","setisin injection 2.5 mg/ml"]},{"id":79,"name":"Neuro Polyvalent Snake Antivenom","category":"antidote","brand":"QSMI Thai Red Cross Neuro Polyvalent Snake Antivenom","diluent":"NS, D5","reconstitution":["Reconstitute with provided solvent or 10 ml WFI"],"dilution":["Dilute the reconstituted antivenom with 5 – 10 ml/kg diluent for children or 250 – 500 ml diluent for adult"],"administration":["IV infusion","• Initial dose is 50 ml (5 vials) for kraits or 100 ml (10 vials) for cobra & king cobra","• Administer at 1 – 2 ml/min over 10 – 15 min. If no reaction, complete the infusion at a rate 5 – 10","ml/min within less than 1 hr","• Subsequent dose can be given every 1 – 2 hr according to clinical signs and symptoms."],"calculation":[],"storage":{"recon":"24 hr (preferably to use immediately)","dil":"24 hr (preferably to use immediately)"},"remarks":["• Indicated for local and systemic envenomation from Cobra (Naja kaouthia & Naja sumatrana), King","Cobra (Ophiophagus hannah), Malayan Krait (Bungarus candidus), Banded Krait (Bungarus fasciatus)","• Dose for children should be similar to adult, the dose depends on the amount of venom instead of the","size of patients"],"ham":true,"tags":["neuro polyvalent snake antivenom","antidote","qsmi thai red cross neuro polyvalent snake antivenom"]},{"id":80,"name":"Noradrenaline","category":"vasopressor","brand":"Cardiamed 4 mg/4 ml, Levophed 4 mg/4 ml, Biemefrin 4mg/4ml","diluent":"D5, D5NS","reconstitution":["Not required"],"dilution":["IV infusion","• Single strength: Dilute 1 ampoule in 50 ml diluent (0.08 mg/ml)","• Double strength: Dilute 2 ampoule in 50 ml diluent (0.16 mg/ml)","• Max concentration: 32 mg/50 ml"],"administration":["Continuous IV infusion","• Dose: 8 – 12 mcg/min; maintenance dose 2 – 4 mcg/min","• Rate of infusion: As per calculation above","• Must always be administered through a dedicated lumen of a central line"],"calculation":["Eg. Doctor ordered IV Noradrenaline 0.05 mcg/kg/min. Patient’s weight is 70 kg. What is the infusion rate?","1. Determine dose (mg/hr) = Dose (mcg/kg/min) x BW (kg) x 60 min/hr","1000 mcg/mg","= 0.05 x 70 x 60 = 0.21 mg/hr","2. Determine concentration (mg/ml) = 0.16 mg/ml (if double strength is used)","3. Calculate infusion rate (ml/hr) = Dose (mg/hr) = 0.21 ≈ 1.3 ml/hr","Concentration (mg/ml) 0.16"],"storage":{"dil":"24 hr"},"remarks":["• D5 is recommended to be used as the diluent as it provides protection against excessive oxidation","where subsequently can cause loss of potency","• Administration with NS is not recommended by the manufacturer but stability in NS has been","demonstrated."],"ham":false,"tags":["noradrenaline","vasopressor","cardiamed 4 mg/4 ml, levophed 4 mg/4 ml, biemefrin 4mg/4ml"]},{"id":81,"name":"Omeprazole","category":"other","brand":"Omezol Lyo-Injection 40 mg","diluent":"Not required","reconstitution":["Reconstitute with provided solvent"],"dilution":["Not required"],"administration":["Slow IV","• Administer over not less than 2.5 min (no greater than 4 ml/min)"],"calculation":[],"storage":{"recon":"4 hr","dil":"4 hr"},"remarks":["• No other infusion solution should be used for dilution of this drug"],"ham":false,"tags":["omeprazole","other","omezol lyo-injection 40 mg"]},{"id":82,"name":"Ondansetron","category":"other","brand":"Zofran Injection 8 mg/4 ml, Flexi-amp Ampoules 8 mg/4 ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dose ≥ 8 mg: dilute in 50 – 100 ml diluent"],"administration":["IV infusion","• Administer over 15 min after further dilution"," For dose of 8 mg, can be given by constant infusion of 1 mg/hr for up to 24 hr"," For doses ≥ 8 mg and up to 32 mg may only be given by IV infusion over 15 min","IM","• Undiluted over at least 30 sec, preferably over 2 – 5 min"],"calculation":[],"storage":{"dil":"7 days 7 days"},"remarks":[],"ham":false,"tags":["ondansetron","other","zofran injection 8 mg/4 ml, flexi-amp ampoules 8 mg/4 ml"]},{"id":83,"name":"Oxytocin","category":"other","brand":"Udoxan Injection 10 IU/ml","diluent":"NS , or lactated Ringer’s solution","reconstitution":["Not required"],"dilution":["IV infusion","• Induction and Enhancement of Labour","• Dilute 10 IU to 1000 ml diluent to yield Oxytocin 0.01 IU/ml (10 mIU/ml)","• Postpartum uterine bleeding","• Dilute 10 – 40 IU to running IV infusion , max: 40 IU/1000 ml"],"administration":["IV infusion","• For induction and enhancement of labour","• Administer at 1 – 4 mIU/min (0.1 – 0.4 ml/min or 2 – 8 drops/min). Increase rate gradually at","intervals of not shorter than 20 min. Max rate: 20 mIU/min (2 ml/min or 40 drops/min)","• For postpartum bleeding","• Administer 10 – 40 IU at a rate sufficient to sustain uterine contraction and control uterine atony.","IM","• Administer 10 IU after delivery"],"calculation":[],"storage":{},"remarks":["• IV bolus for more than 2 I.U can cause acute hypotension","• Use of D5 is not recommended. Not compatible with solutions containing bisulphites and","metasulphites as preservatives","• Do not exceed 30 IU in 12-hr period because of risk of water intoxication"],"ham":false,"tags":["oxytocin","other","udoxan injection 10 iu/ml"]},{"id":84,"name":"Oxytocin -Ergometrine","category":"other","brand":"Syntometrine 5 IU/500 micrograms solution for Injection","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IM","• Maximum 3 doses (3 ml) within 24 hr","Slow IV","• Limited for cases of severe haemorrhage due to uterine atony: 0.5 – 1 ml"],"calculation":[],"storage":{},"remarks":["• Product should not be exposed to sunlight"],"ham":false,"tags":["oxytocin -ergometrine","other","syntometrine 5 iu/500 micrograms solution for injection"]},{"id":85,"name":"Pancuronium","category":"other","brand":"Pancuronium Bromide-Fresenius 4 mg/2 ml","diluent":"NS, D5, lactated Ringer’s solution","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IV","• ICU: 0.05 – 0.1 mg/kg bolus followed by 0.8 – 1.7 mcg/kg/min once initial recovery from bolus","observed or 0.1 – 0.2 mg/kg every 1 – 3 hr"],"calculation":[],"storage":{"dil":"48 hr"},"remarks":["• Use ideal body weight for obese patients.","• Contains benzyl alcohol, avoid use in children under two years of age."],"ham":true,"tags":["pancuronium","other","pancuronium bromide-fresenius 4 mg/2 ml"]},{"id":86,"name":"Pantoprazole","category":"other","brand":"Pantosec 40 mg, Vaxcel Pantoprazole 40 mg Injection","diluent":"NS, D5","reconstitution":["Reconstitute with provided solvent or 10 ml NS"],"dilution":["IV infusion","• Dilute 40 – 80 mg in 100 ml diluent","Continuous IV infusion","• Dilute 80 mg in 100 ml diluent"],"administration":["Slow IV","• Administer over at least 2 min","IV infusion","• Administer over 15 min (not to exceed 7 ml/min)","Continuous IV infusion","• Administer at a rate of 10 ml/hr (dose: 8 mg/hr)"],"calculation":[],"storage":{"recon":"12 hr","dil":"12 hr"},"remarks":["• Reconstituted solution does not need to be protected from light"],"ham":false,"tags":["pantoprazole","other","pantosec 40 mg, vaxcel pantoprazole 40 mg injection"]},{"id":87,"name":"Paracetamol","category":"other","brand":"Ifimol*IV 10 mg/ml, Paracetamol-AFT 10 mg/ml","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IV infusion","• Administer over 15 min"],"calculation":[],"storage":{},"remarks":[],"ham":false,"tags":["paracetamol","other","ifimol*iv 10 mg/ml, paracetamol-aft 10 mg/ml"]},{"id":88,"name":"Parecoxib Sodium","category":"other","brand":"Dynastat® 40 mg","diluent":"Not required","reconstitution":["Reconstitute 40 mg vial with 2 ml of provided solvent (Concentration: 20 mg/ml)"],"dilution":["Not required"],"administration":["IV bolus","• May be given directly into a vein or into an existing IV line","IM","• Should be given slowly and deeply into the muscle"],"calculation":[],"storage":{"recon":"24 hr"},"remarks":["• From a microbiological point of view, the prepared product should be used immediately. If not used","immediately, in-use storage times would not normally be longer than 12 hours at 25°C.","• Do not inject Parecoxib into an IV line delivering any other drug. The IV line must be adequately","flushed prior to, and after Parecoxib injection with a solution of known compatibility."],"ham":false,"tags":["parecoxib sodium","other","dynastat® 40 mg"]},{"id":89,"name":"Pethidine","category":"sedation","brand":"Pethidine Injection 50 mg/ml & 100 mg/2 ml","diluent":"NS, D5, D10, lactated Ringer’s solution","reconstitution":["Not required"],"dilution":["Slow IV","• Use undiluted, or preferably dilute with 5 ml diluent","IV infusion","• Dilute each 10 mg in 1 ml diluent (concentration: 10 mg/ml)"],"administration":["Slow IV","IV infusion","• Administer at 15 – 35 mg/hr (as required)","IM, SC"],"calculation":[],"storage":{},"remarks":["• Ensure patient is lying down during IV administration","• Rapid I.V. injection increases risk of serious adverse reactions (such as severe respiratory depression,","apnea, hypotension, peripheral circulatory, collapse, and cardiac arrest). ."],"ham":true,"tags":["pethidine","sedation","pethidine injection 50 mg/ml & 100 mg/2 ml"]},{"id":90,"name":"Phenobarbitone","category":"neuro","brand":"Phenobarbital Sodium Injection 200 mg/ml","diluent":"WFI","reconstitution":["Not required"],"dilution":["IV bolus","• May be given undiluted, or diluted with 10 times its own volume (10 ml) with diluent."],"administration":["IV bolus","• Administer at a rate NOT more than 60 mg/min in adults and 30 mg/min in children","IM (deep)"],"calculation":[],"storage":{},"remarks":["• Avoid SC administration because severe reactions (tissue necrosis and pain) may occur.","• For IM injection, do not exceed 5 ml per injection site due to potential for tissue irritation.","• Rapid IV administration can cause respiratory depression."],"ham":false,"tags":["phenobarbitone","neuro","phenobarbital sodium injection 200 mg/ml"]},{"id":91,"name":"Phenylephrine","category":"vasopressor","brand":"Frenin 10 mg/ml","diluent":"D5, NS, D5W, WFI","reconstitution":["Not required"],"dilution":["Slow IV","• Dilute 10 mg (1 ml) with 9 ml WFI","IV infusion","• Dilute 10 mg (1 ml) in 500 ml diluent"],"administration":["SC, IM","Slow IV","• Administer over 20 – 30 sec","IV infusion","• Administer up to 180 mcg/min, reduced according to response to 30 – 60 mcg/min"],"calculation":[],"storage":{"dil":"4 hr 24 hr"},"remarks":["• Administration of phenylephrine in late pregnancy or labour may cause foetal hypoxia and bradycardia"],"ham":true,"tags":["phenylephrine","vasopressor","frenin 10 mg/ml"]},{"id":92,"name":"Phenytoin","category":"neuro","brand":"Dilantin 250 mg/5 ml","diluent":"NS","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute dosage required in 50 – 100 ml diluent (maximum concentration: 10 mg/ml)"],"administration":["IV infusion","• Administer over 1 hr","• Do not exceed dose of 50 mg/min in adults and not to exceed 1 – 3 mg/kg/min in neonates and","children","Slow IV","• Administer slowly, not exceeding 50 mg/min in adults"],"calculation":[],"storage":{"dil":"Stable as long as free of haziness"},"remarks":["• Avoid IM administration due to severe risk of local tissue destruction and necrosis; use Fosphenytoin if","IM administration necessary","• The manufacturer’s labelling includes IM administration; however, in general the IM route should be","avoided and should not be used for status epilepticus"],"ham":false,"tags":["phenytoin","neuro","dilantin 250 mg/5 ml"]},{"id":93,"name":"Piperacillin-Tazobactam","category":"antibiotic","brand":"Tapicin Powder for Injection 4.5 g","diluent":"NS, D5, WFI","reconstitution":["Reconstitute each vial with 20 ml of WFI, NS or D5"],"dilution":["IV infusion","• Dilute with 50 – 150 ml diluent"],"administration":["IV bolus","• Administer over 3 – 5 min","IV infusion","• Administer over 30 min","• Administer over 3 – 4 hr (extended infusion)"],"calculation":[],"storage":{"recon":"24 hr 7 days"},"remarks":["• Extended infusion has been shown to improve the time the free drug remains above MIC that predicts","the killing characteristic of the antibiotic"],"ham":false,"tags":["piperacillin-tazobactam","antibiotic","tapicin powder for injection 4.5 g"]},{"id":94,"name":"Potassium Chloride","category":"electrolyte","brand":"Injecsol K10 Potassium Chloride 10% w/v Injection BP (Each 10 ml contains 13.4 mmol Potassium Ion & 13.4 mmol Chloride Ion)","diluent":"NS","reconstitution":["Not required"],"dilution":["Dilute 1 vial (10 ml) with not less than 500 ml of diluent (max concentration: 40 mmol/l)"],"administration":["IV infusion","• Max rate: 10 mmol/hr , 10 – 20 mEq/hr . Total dose not to exceed 200 mmol/24hr (2 – 3","mmol/kg/24hr).","• In urgent treatment (serum K+ < 2 mmol/L with ECG changes or paralysis): max rate 40 mmol/hr, up to","400 mmol/24 hr (with cardiac monitoring)."],"calculation":[],"storage":{},"remarks":["• Potassium Chloride must not be injected undiluted","• Too rapid infusion rate may cause hyperkalaemia, local pain and rarely, vein irritation. Adjust infusion","rate per tolerance","• Maximum infusion rate without cardiac monitoring is 20 mEq/hr","• Concentration and rate of infusion may be greater with central line administration (peripheral infusion:","10 mEq/100 ml; central infusion: 20 – 40 mEq/100 ml)"],"ham":true,"tags":["potassium chloride","electrolyte","injecsol k10 potassium chloride 10% w/v injection bp (each 10 ml contains 13.4 mmol potassium ion & 13.4 mmol chloride ion)"]},{"id":95,"name":"Potassium Dihydrogen Phosphate","category":"electrolyte","brand":"DBL Potassium Dihydrogen Phosphate Concentrated Injection 1.361 g/10 ml (Each 10 ml contains 10 mmol potassium ions, 10 mmol phosphate ions & 20 mmol hydrogen ions)","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["Dilute up to 10 mmol phosphate in 100 ml or 250 ml diluent","*Dose, concentration of infusion and rate of administration may be dependent on patient condition and specific institution","policy."],"administration":["IV infusion","• Administer over 12 hr (adults); over 6 hr (children) not to exceed 0.2 mmol/kg/hr","• Administer over 4 – 6 hr"],"calculation":[],"storage":{"dil":"Use immediately Use immediately"},"remarks":["• Must be diluted before use","• For peripheral line, should not exceed 10 mmol/250 ml","• Phosphates are incompatible with calcium, magnesium containing solutions","• Use of phosphate in severe renal impairment is contraindicated"],"ham":true,"tags":["potassium dihydrogen phosphate","electrolyte","dbl potassium dihydrogen phosphate concentrated injection 1.361 g/10 ml (each 10 ml contains 10 mmol potassium ions, 10 mmol phosphate ions & 20 mmol hydrogen ions)"]},{"id":96,"name":"Pralidoxime","category":"antidote","brand":"Pampara Injection 500 mg/20 ml","diluent":"NS","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute 1 – 2 g in 100 ml NS"],"administration":["IV infusion","• Administer over 15 – 30 min (max rate: 200 mg/min)","Slow IV","• Administer over > 5 min (max concentration: 50 mg/ml) for fluid restriction only","SC, IM"],"calculation":[],"storage":{},"remarks":[],"ham":false,"tags":["pralidoxime","antidote","pampara injection 500 mg/20 ml"]},{"id":97,"name":"Prochlorperazine Mesylate","category":"other","brand":"Lartil Injection 12.5 mg/ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute 20 mg in no less than 1 L of diluent","• Dilute in 50 – 100 ml diluent"],"administration":["IM","• Administer by deep IM into outer quadrant of buttocks","Slow IV","• Administer at a rate no faster than 5 mg/min (usual rate: 2.5 mg/min)","IV infusion","• Administer at 1 mg/min"],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":["• Do not administer as IV bolus injection","• Subcutaneous administration is not advisable because of local irritation"],"ham":false,"tags":["prochlorperazine mesylate","other","lartil injection 12.5 mg/ml"]},{"id":98,"name":"Promethazine","category":"other","brand":"Promethazine HCl-Fresenius 50 mg/2 ml Injection","diluent":"WFI, D5, D10, NS","reconstitution":["Not required"],"dilution":["Slow IV & IV infusion","• Not required or dilute 50 mg (2 ml) in 18 ml NS (Concentration: 2.5 mg/ml)"],"administration":["IM","Slow IV","IV infusion","• Final concentration should not be more than 25 mg/ml (usual concentration: 2.5mg/ml)","• Administer over 10 – 15 min (max rate: 25 mg/min)"],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":["• Not for subcutaneous use (Promethazine is a chemical irritant)","• Drug may form precipitate with Heparin, flush heparinised infusion set with sterile WFI or NS solution","before and after administration","• IV administration is not the preferred route; severe tissue damage may occur. Ensure proper needle or","catheter placement prior to and during administration."],"ham":false,"tags":["promethazine","other","promethazine hcl-fresenius 50 mg/2 ml injection"]},{"id":99,"name":"Propofol","category":"sedation","brand":"Fresofol (10 mg/ml) 1% MCT/LCT Emulsion for Injection or Infusion","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["No further dilution required or may be diluted (maximum dilution must not exceed 1 part with 4 parts of","diluent, minimum concentration: 2 mg/ml)"],"administration":["IV infusion","• Glass infusion bottles must be used for diluted propofol","• Infusion of undiluted propofol should not exceed 12 hr"],"calculation":[],"storage":{"dil":"6 hr"},"remarks":["• For single use, any unused emulsion must be discarded","• If two layers can be seen after shaking, the emulsion should not be used"],"ham":false,"tags":["propofol","sedation","fresofol (10 mg/ml) 1% mct/lct emulsion for injection or infusion"]},{"id":100,"name":"Protamine","category":"thrombolytic","brand":"Protamine Sulphate 10 mg/ml Solution for Injection","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["IV bolus","• Maximum of 50 mg administered over 10 min"],"calculation":[],"storage":{},"remarks":["• Use immediately after opening","• Too rapid administration may cause hypotension","• 1 mg of Protamine neutralises about 100 unit of Heparin given subcutaneously","• Dose of Protamine for reversal Heparin given intravenously:","Time elapsed since last dose of IV","heparin Dose of Protamine to neutralise 100 units of Heparin (mg)","Immediate 1","30 – 60 minutes 0.5 – 0.75","> 2 hours 0.25 – 0.375"],"ham":false,"tags":["protamine","thrombolytic","protamine sulphate 10 mg/ml solution for injection"]},{"id":101,"name":"Ranitidine","category":"other","brand":"Arnetin 50 mg/2 ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["Slow IV","• Dilute with 20 ml diluent (max concentration: 2.5 mg/ml)","IV infusion","• Dilute with 100 ml diluent (max concentration: 0.5 mg/ml)","Continuous IV infusion","• For other than Zollinger-Ellison syndrome: Dilute 150 mg in 250 ml diluent","• For Zollinger-Ellison syndrome: Add to diluent to produce concentration not exceeding 2.5 mg/ml"],"administration":["IM","• Administer undiluted","Slow IV","• Administer over 2 min but inject no faster than 4 ml/min","IV infusion","• Administer over 2 hr at a rate of 25 mg/hr (1) or over 15 – 20 min","Continuous IV infusion","• For other than Zollinger-Ellison syndrome: Administer at 6.25 mg/hr for 24 hr","• For Zollinger-Ellison syndrome: Start infusion at 1 mg/kg/hr"],"calculation":[],"storage":{"dil":"24 hr"},"remarks":[],"ham":false,"tags":["ranitidine","other","arnetin 50 mg/2 ml"]},{"id":102,"name":"Rocuronium","category":"other","brand":"Esmeron 50 mg/5 ml","diluent":"NS, D5, NSD5, lactated Ringer’s solution","reconstitution":["Not required"],"dilution":["Continuous IV infusion","• Dilute with diluent to a concentration of 0.5 – 2 mg/ml","• Maximum concentration: 5 mg/ml"],"administration":["IV bolus","Continuous IV infusion","• Rate of infusion is as directed by physician (as requirements vary from patient to patient and with the","anaesthetic method used)."],"calculation":[],"storage":{"dil":"24 hr 24 hr"},"remarks":["• After dilution, chemical and physical in-use stability has been demonstrated for 72 hr at 30°C. But,","from a microbiological point of view, the diluted product should be used immediately."],"ham":true,"tags":["rocuronium","other","esmeron 50 mg/5 ml"]},{"id":103,"name":"Salbutamol","category":"respiratory","brand":"Salbutamol Injection “Yung Shin” 0.5 mg/ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["Slow IV","• Dilute 1 ml of the 0.5 mg/ml to 10 ml WFI (concentration: 50 mcg/ml)","IV infusion","• Dilute 5 mg in 500 ml NS, WFI or D5","• Preterm labor, syringe pump administration: Dilute 10 mg in 40 ml D5 (final concentration: 200","mcg/ml)"],"administration":["Slow IV","IV infusion","• Administer at a rate of 3 – 20 mcg/min. Infusion should not exceed 20 mcg/min. Faster rates have","been used in respiratory failure.","• Preterm labor, syringe pump administration: Administer at a rate of 10 – 45 mcg/min. Do not infuse for","more than 48 hr.","IM, SC"],"calculation":[],"storage":{"dil":"24 hr"},"remarks":["• Do not inject undiluted. Reduce concentration by at least 50% before infusing"],"ham":true,"tags":["salbutamol","respiratory","salbutamol injection “yung shin” 0.5 mg/ml"]},{"id":104,"name":"Sodium Bicarbonate","category":"electrolyte","brand":"Pharmaniaga Sodium Bicarbonate 8.4% Injection (10 mEq/10 ml = 10 mmol/10 ml)","diluent":"NS, D5, WFI","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute 1 ampoule (10 ml) to 46 ml of diluent to an isotonic concentration of 1.5% w/v","SC","• Dilute 1 ml of Sodium Bicarbonate 8.4% with 4.6 ml WFI (isotonic solution 1.5%)"],"administration":["IV infusion","• 2 – 5 mEq/kg over 4 – 8 hours. Dosage is highly individualized based on patient’s condition, blood pH","and carbon dioxide content.","Slow IV (for emergency cases)","• Administer slowly over 5 min (maximum rate in infants: 10 mEq/min)","SC","• To be used only when IV route is not applicable"],"calculation":[],"storage":{},"remarks":["• Undiluted hypertonic 8.4% sodium bicarbonate may be given by IV injection during cardiac arrest","• Avoid rapid infusion, which may cause tetany in children","• In children, do not administer more than 8 mEq/kg/day","• Do not give concurrently with calcium or catecholamine. If patient is receiving any of these drugs, flush","IV line thoroughly after each dose"],"ham":true,"tags":["sodium bicarbonate","electrolyte","pharmaniaga sodium bicarbonate 8.4% injection (10 meq/10 ml = 10 mmol/10 ml)"]},{"id":105,"name":"Sodium Nitroprusside","category":"other","brand":"Nitroprussiat Fides 50 mg","diluent":"D5","reconstitution":["Reconstitute with provided solvent"],"dilution":["Dilute reconstituted solution with 500 – 1000 ml diluent"],"administration":["IV infusion (only with an infusion pump)","• Administer initially at 0.3 mcg/kg/min, titrate every few min to desired effect. Usual effective rate is 3","mcg/kg/min. Max rate 10 mcg/kg/min.","• Be aware that if drug is given at a rate more than 500 mcg/kg faster than 2mcg/kg/min, cyanide is","generated at a rate faster than patient can eliminate it"],"calculation":[],"storage":{"dil":"4 hr"},"remarks":["• Never infuse at maximum dosage rate for more than 10 minutes. If blood pressure is not adequately","controlled after 10 minutes of maximum-rate infusion, end infusion immediately.","• Must be protect from light during preparation as it is sensitive to certain wavelength of lights.","(wrapping with tin foil)","• Do not administer other drug in the same solution","• Watch for signs and symptoms of cyanide toxicity (lactic acidosis, dyspnea, headache, vomiting,","confusion and loss of consciousness)"],"ham":false,"tags":["sodium nitroprusside","other","nitroprussiat fides 50 mg"]},{"id":106,"name":"Streptokinase","category":"thrombolytic","brand":"Streptase ® 1.5 MIU/vial","diluent":"NS, D5, lactated Ringer’s solution, laevulose solution","reconstitution":["Reconstitute with 5 ml of NS or D5"],"dilution":["Dilute reconstituted solution (1,500,000 IU) with 50 – 250 ml of diluent or with 150 ml D5 (10,000 IU/ml)"],"administration":["IV, Intraarterially","• Acute evolving transmural myocardial infarction: 1.5 MIU over 1 hr","• Pulmonary embolus: Loading dose 250,000 IU over 30 min followed by 100,000 IU/hr for 24 hr"],"calculation":[],"storage":{"recon":"Use immediately 24 hr"},"remarks":["• Give test dose of 100 IU and wait for 20 minutes to check for hypersensitivity","• Infusion should be performed slowly at the beginning of therapy as fall in blood pressure,","increase/decrease in heart rate are commonly observed","• Do not use drop-counting infusion methods, since drug may alter drop size","• Reconstituted solution can be filtered through 0.8-micron filter"],"ham":true,"tags":["streptokinase","thrombolytic","streptase ® 1.5 miu/vial"]},{"id":107,"name":"Sulphamethoxazole-Trimethoprim","category":"antibiotic","brand":"DBLTM Sulfamethoxazole 400 mg and Trimethoprim 80 mg Concentrate Injection BP 480 mg/5ml Injection","diluent":"D5, NS, D10, HS, Hartmann’s Injection","reconstitution":["Not required"],"dilution":["Dilute 1 ml to 25 – 30 ml of diluent"],"administration":["IV infusion","• Administer over 60 – 90 min","• Duration of infusion should not exceed 1.5 hr"],"calculation":[],"storage":{"dil":"24 hr Do not refrigerate"},"remarks":["• Must be diluted prior to administration","• Avoid rapid infusion or bolus injection","• Not for IM injection"],"ham":false,"tags":["sulphamethoxazole-trimethoprim","antibiotic","dbltm sulfamethoxazole 400 mg and trimethoprim 80 mg concentrate injection bp 480 mg/5ml injection"]},{"id":108,"name":"Suxamethonium","category":"other","brand":"Suxamethonium Chloride-Fresenius 100 mg/2ml","diluent":"D5, NS","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute with 50 – 100 ml of diluent (concentration: 1 – 2 mg/ml)"],"administration":["IM","• Administer deep IM only when IV access is not available (usually for infants and older children). Total","dose not exceeding 150 mg","IV bolus","• Administer by rapid IV injection without further dilution","IV infusion","• Administer at 2.5 – 4.3 mg/min. Total dose not to exceed 500 mg/hr"],"calculation":[],"storage":{"dil":"Use immediately"},"remarks":[],"ham":true,"tags":["suxamethonium","other","suxamethonium chloride-fresenius 100 mg/2ml"]},{"id":109,"name":"Tenecteplase","category":"thrombolytic","brand":"Metalyse 6000 units (30 mg)","diluent":"Not required","reconstitution":["Reconstitute with provided solvent (in pre-filled syringe) to a concentration of 5 mg/ml"],"dilution":["Not required"],"administration":["IV bolus","• Administer the appropriate dose over 5 – 10 sec"],"calculation":["Volume required to administer the correct dose:","Patient’s body weight (kg) Tenecteplase dose (mg) Corresponding volume of","reconstituted solution (ml)","< 60 30 6","60 – 69 35 7","70 – 79 40 8","80 – 89 45 9","> 90 50 10"],"storage":{"recon":"8 hr 24 hr"},"remarks":["• If a line is used, the line should be flushed after Metalyse injection for proper delivery.","• Metalyse should not be administered into a line containing dextrose or mixed with other drugs in the","same venous line.","• Metalyse may be used in a pre-existing intravenous line that has been used for the administration of","NS ONLY.","• Please refer to the product leaflet for detailed instructions on the use and handling of Metalyse","Injection."],"ham":true,"tags":["tenecteplase","thrombolytic","metalyse 6000 units (30 mg)"]},{"id":110,"name":"Terbutaline","category":"respiratory","brand":"Baltic 0.5 mg/ml","diluent":"D5, NS","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute 1.5 – 2.5 mg (3 – 5 ampoules) with 500 ml diluent"],"administration":["SC","• Administer undiluted","IV infusion","• Administer at a rate of 90 – 300 mcg/hr with concentration of 3 – 5 mcg/ml for 8 – 10 hr"],"calculation":[],"storage":{},"remarks":["• This preparation contains benzyl alcohol, its use should be avoided in children under two years of age.","Not to be used in neonates"],"ham":true,"tags":["terbutaline","respiratory","baltic 0.5 mg/ml"]},{"id":111,"name":"Thiamine","category":"other","brand":"Benerva® 100 mg/ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute 1 – 3 ampoules with 100 ml diluent"],"administration":["IM","Slow IV","• Administer over 5 min","IV infusion","• Administer over 30 min"],"calculation":[],"storage":{"recon":"12 hr","dil":"24 hr"},"remarks":["• Protect the solution from light","• Do not mix in the same syringe as Penicillin, Phenylbutazone or Propylphenazone as precipitation may","occur."],"ham":false,"tags":["thiamine","other","benerva® 100 mg/ml"]},{"id":112,"name":"Thiopental Sodium","category":"sedation","brand":"Pentotex 0.5 g Injection","diluent":"NS, D5","reconstitution":["Reconstitute with diluent"],"dilution":["IV infusion","• Dilute with diluent to a final concentration of 0.2 – 0.4 %. Do not use WFI for these concentration, as","hemolysis will occur"],"administration":["Slow IV","• Administer over 20 – 30 sec","IV infusion","• Administer using infusion pump","Rectal","• May be given rectally as solution for basal anaesthesia in a dose of up to 44 mg/kg; a dose of 30 mg/kg","has been suggested for pre-anaesthetic sedation."],"calculation":["Slow IV IV infusion","WFI 10 – 20 ml -","NS or D5 - 125 – 250 ml","Concentration 25 – 50 mg/ml 2 – 4 mg/ml","Concentration 2.5 % - 5 % 0.2 % - 0.4 %"],"storage":{"recon":"Use immediately 24 hr","dil":"Use immediately"},"remarks":["• Do not mix with solutions of succinylcholine, tubocurarine, or other drugs with acidic pH","• It is advisable to inject a small test dose of 25 – 75 mg (1 – 3 ml of a 2.5% solution) to assess tolerance","or unusual sensitivity"],"ham":false,"tags":["thiopental sodium","sedation","pentotex 0.5 g injection"]},{"id":113,"name":"Tirofiban Hydrochloride","category":"thrombolytic","brand":"Aggrastat ® 0.25 mg/ml (50 ml vial)","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute up to 250 ml of diluent (max concentration: 50 mcg/ml)"],"administration":["Slow IV","• Administer over 5 min","IV infusion","• Administer according to individualized CrCl in 12 – 24 hr"],"calculation":["Infusion rate for CrCl > 60 ml/min (ml/hr) = 0.15 mcg/kg/min x Body Weight (kg) x 60 min/hr","50 mcg/ml","Infusion rate for CrCl < 60 ml/min (ml/hr) = 0.075 mcg/kg/min x Body Weight (kg) x 60 min/hr","50 mcg/ml"],"storage":{"dil":"24 hr"},"remarks":["• To be administered in combination with heparin","• Should not be administered in the same IV line as diazepam","• Do not use plastic containers in series connection"],"ham":true,"tags":["tirofiban hydrochloride","thrombolytic","aggrastat ® 0.25 mg/ml (50 ml vial)"]},{"id":114,"name":"Tramadol","category":"sedation","brand":"Domadol 50 mg/ml & 100 mg/2 ml","diluent":"NS, D5","reconstitution":["Not required"],"dilution":["IV infusion","• Dilute with suitable volume of diluent"],"administration":["IM, SC","Slow IV","• Administer over 2 – 3 min","IV infusion","• Administer at a suitable rate"],"calculation":[],"storage":{},"remarks":[],"ham":false,"tags":["tramadol","sedation","domadol 50 mg/ml & 100 mg/2 ml"]},{"id":115,"name":"Tranexamic Acid","category":"thrombolytic","brand":"Tranexamic Acid 10 % w/v (500 mg/5 ml)","diluent":"Not required","reconstitution":["Not required"],"dilution":["Not required"],"administration":["Slow IV","• Administer over 5 – 10 min (rate: 1 ml/min)","IM"],"calculation":[],"storage":{},"remarks":["• When administer through IM, avoid contact with nerves","• Also, if repeated injection is needed through IM, change the injection site","• Tranexamic acid is incompatible with blood or injections containing penicillin"],"ham":true,"tags":["tranexamic acid","thrombolytic","tranexamic acid 10 % w/v (500 mg/5 ml)"]},{"id":116,"name":"Urokinase","category":"thrombolytic","brand":"Urokinase-GCC Inj 6000 IU","diluent":"NS","reconstitution":["Reconstitute with small amount of sterile WFI or saline"],"dilution":["Dilute with diluent to a desired volume for administration"],"administration":["Loading dose (in 15 ml solution)","• Administer over 10 min","IV infusion","• Administer over 12 – 24 hr"],"calculation":[],"storage":{},"remarks":[],"ham":false,"tags":["urokinase","thrombolytic","urokinase-gcc inj 6000 iu"]},{"id":117,"name":"Vancomycin","category":"antibiotic","brand":"DBLTM Vancomycin Hydrochloride 500 mg, Vancomycin Lyomark 50 mg/ml","diluent":"NS, D5","reconstitution":["Reconstitute 1 vial with 10 ml WFI (concentration: 50 mg/ml)"],"dilution":["IV infusion","• Dilute with 100 ml of diluent","• For fluid restricted patients concentration of up to 10 mg/ml may be used","Continuous IV infusion","• Dilute with 250 ml of diluent"],"administration":["IV infusion","• Administer 500 mg over at least 60 min","• Administer 1 g over at least 2 hr","Continuous IV infusion","• Administer over 12 hr. The total daily dose should be split into two and the infusion rate set at 20.8","mg/hr","Oral","• Administer 500 mg in 30 ml of distilled water"],"calculation":[],"storage":{"recon":"96 hr, 48 hr","dil":"24 hr Not more than 24 hr"},"remarks":["• Recommended infusion period of ≥ 30 min for every 500 mg administered","• Not for IM administration","• Rapid IV administration (eg. over less than 60 min) may result in hypotension, flushing, erythema,","urticaria, pruritus and rarely cardiac arrest."],"ham":false,"tags":["vancomycin","antibiotic","dbltm vancomycin hydrochloride 500 mg, vancomycin lyomark 50 mg/ml"]},{"id":118,"name":"Verapamil","category":"cardiac","brand":"Verpamil 5 mg/2 ml","diluent":"D5, NS","reconstitution":["Not required"],"dilution":["Continuous IV infusion","• Dilute 50 mg (10 ampoule = 20 ml) with 80 ml diluent (total volume = 100 ml); final concentration: 0.5","mg/ml"],"administration":["Slow IV","• Administer slowly over 1 min period and 2 min in elderly patient","Continuous IV infusion","• Administer 5 – 10 mg/hr . The total daily dose should not exceed 100 mg (20 ampoules)"],"calculation":[],"storage":{"dil":"24 hr"},"remarks":["• For IV use only","• For continuous electrocardiographic and blood pressure monitoring during IV bolus administration"],"ham":false,"tags":["verapamil","cardiac","verpamil 5 mg/2 ml"]}];

// ─── HOSPITAL BINTULU ETD — ADULT DRUG DILUTION CHART ────
const BINTULU_ADULT = [{"id":1,"name":"Acetylcysteine","strength":"200mg/ml","category":"antidote","rows":[{"indication":"Paracetamol overdose","dose":"Refer NAC guidelines"},{"indication":"Acute liver Injury"}],"tags":["acetylcysteine","antidote"],"quickInfo":"Refer NAC guidelines"},{"id":2,"name":"Acyclovir","strength":"250mg/Vial","category":"antibiotic","rows":[{"indication":"HSV infection","dose":"5-10mg/kg/dose","cont_drugvol":"250mg + 10ml WFI","cont_diluent_rate":"100ml NS over 1 hr","cont_maxconc":"7mg/ml","remarks":"Avoid IM, IV bolus or SC administration."},{"indication":"HIV Infection- Varicella","dose":"10mg/kg Q8hr"}],"tags":["acyclovir","antibiotic"],"quickInfo":"5-10mg/kg/dose"},{"id":3,"name":"Adenosine","strength":"6mg/2ml","category":"cardiac","rows":[{"indication":"SVT","dose":"6mg stat, may repeat dose at 12mg","bolus_dilution":"Undiluted","bolus_rate":"2 sec","remarks":"Halve the dose if administer via central line."}],"tags":["adenosine","cardiac"],"quickInfo":"6mg stat, may repeat dose at 12mg"},{"id":4,"name":"Adrenaline","strength":"1mg/ml","category":"vasopressor","rows":[{"indication":"CPR","dose":"1mg every 4 min","bolus_dilution":"Undiluted","bolus_rate":"1 min"},{"indication":"Anaphylaxis","dose":"IM: (mg) Age <6yo: 0.15 Age 6-12yo: 0.3 Age >12yo: 0.5 May repeat every 5-15 min"},{"indication":"Any shock/ unstable bradycardia","dose":"Start 2-20mcg/min or 2-20ml/hr","bolus_dilution":"Refer inotrope infusion guide (single/double conc)","bolus_rate":"Administer via central line."}],"tags":["adrenaline","vasopressor"],"quickInfo":"1mg every 4 min"},{"id":5,"name":"Alteplase","strength":"50mg/vial","category":"thrombolytic","rows":[{"indication":"Acute ischemic stroke","dose":"0.9mg/kg (Max: 90mg)","bolus_dilution":"Give 10% of dose","bolus_rate":"1 min","cont_diluent_rate":"Give 90% of dose over 60 min"},{"indication":"Pulmonary embolism","dose":"100mg over 2 hr","cont_drugvol":"100mg","cont_diluent_rate":"100ml over 2 hr"}],"tags":["alteplase","thrombolytic"],"quickInfo":"0.9mg/kg (Max: 90mg)"},{"id":6,"name":"Aminophylline","strength":"250mg/10ml","category":"respiratory","rows":[{"indication":"Reversible airflow obstruction","dose":"Loading dose: 5mg/kg or 250mg","bolus_dilution":"100 ml NS","bolus_rate":"30 min","remarks":"Dose should be based on ideal body weight.Dilute with NS only. Rapid injection is associated with hypotension and arrhythmias."},{"dose":"Maintenance dose: (mg/kg/hr) Age <60yo: 0.5 Age >60yo: 0.3 Cardiac problem: 0.25","cont_drugvol":"20ml (500mg)","cont_diluent_rate":"500mg + 480ml NS","cont_maxconc":"1mg/ml"}],"tags":["aminophylline","respiratory"],"quickInfo":"Loading dose: 5mg/kg or 250mg"},{"id":7,"name":"Amiodarone","strength":"150mg/3ml","category":"cardiac","rows":[{"indication":"Pulseless VT/ VF","dose":"300mg stat, may repeat dose at 150mg","bolus_dilution":"Undiluted","bolus_rate":"1 min"},{"indication":"Non cardiac arrest Stable VT/SVT Stable fast AF","dose":"Loading dose: Step 1: 150mg stat","bolus_dilution":"100ml D5","bolus_rate":"15 min","remarks":"Dilute with D5 only."},{"dose":"Maintenance dose: Step 2: 360mg over 6hrs (33.3ml/hr) Step 3: 540mg over 18hrs (16.7ml/hr)","cont_drugvol":"18ml (900mg)","cont_diluent_rate":"900mg + 482ml D5","cont_maxconc":"1.8mg/ml","remarks":"Conc >2mg/ml required central venous line."}],"tags":["amiodarone","cardiac"],"quickInfo":"300mg stat, may repeat dose at 150mg"},{"id":8,"name":"Amoxycillin/ Clavulanic Acid","strength":"1.2g/vial (Augmentin)","category":"other","rows":[{"indication":"Susceptible infections","dose":"1.2g Q8hr","bolus_dilution":"20ml WFI","bolus_rate":"3-4 min","cont_drugvol":"1.2g + 20ml WFI","cont_diluent_rate":"50-100ml NS over 30 min","remarks":"Less stable in infusion solution containing glucose, dextran or bicarbonate. Use within 20 min of reconstitution."}],"tags":["amoxycillin/ clavulanic acid","other"],"quickInfo":"1.2g Q8hr"},{"id":9,"name":"Ampicillin/ Sulbactam (2:1)","strength":"1.5g/vial (Unasyn)","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"1.5-3g Q6-8hr","bolus_dilution":"3.2ml WFI","bolus_rate":"10 min","cont_drugvol":"1.5g + 3.2ml WFI","cont_diluent_rate":"50-100ml NS over 30 min","cont_maxconc":"45mg/ml","remarks":"Do not freeze."}],"tags":["ampicillin/ sulbactam (2:1)","antibiotic"],"quickInfo":"1.5-3g Q6-8hr"},{"id":10,"name":"Artesunate","strength":"60mg/vial","category":"other","rows":[{"indication":"Severe Malaria","dose":"2.4mg/kg at 0, 12 and 24 hr then Q24hr","bolus_dilution":"5% NaHCO3 (provided) + 6ml NS","bolus_rate":"3-4ml/ min","remarks":"Inject directly after dilution."}],"tags":["artesunate","other"],"quickInfo":"2.4mg/kg at 0, 12 and 24 hr then Q24hr"},{"id":11,"name":"Atropine","strength":"1mg/ml","category":"antidote","rows":[{"indication":"Symptomatic bradycardia","dose":"0.5mg every 3-5 min (Max: 3mg total dose)","bolus_dilution":"Undiluted","bolus_rate":"30 sec","remarks":"Dose <0.5mg associated with paradoxical bradycardia."},{"indication":"Organophosphate poisoning","dose":"Refer antidotes guidelines"}],"tags":["atropine","antidote"],"quickInfo":"0.5mg every 3-5 min (Max: 3mg total dose)"},{"id":12,"name":"Azithromycin","strength":"500mg/vial","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"500mg Q24hr","cont_drugvol":"500mg + 4.8ml WFI","cont_diluent_rate":"250ml NS over 1 hr","cont_maxconc":"2mg/ml","remarks":"Do not give as IV bolus/ IM."}],"tags":["azithromycin","antibiotic"],"quickInfo":"500mg Q24hr"},{"id":13,"name":"Benzylpenicillin","strength":"1M.U. (600mg), 5M.U. (3g)","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"Usual dose:5-24 MIU/day in divided dose","cont_drugvol":"5MIU+ 10ml WFI","cont_diluent_rate":"100ml NS over 1 hr","cont_maxconc":"100,000IU/ml","remarks":"Too rapid administration or excessive doses may cause electrolyte imbalance and/or seizure."}],"tags":["benzylpenicillin","antibiotic"],"quickInfo":"Usual dose:5-24 MIU/day in divided dose"},{"id":14,"name":"Calcium Gluconate","strength":"10% (1g/10ml)","category":"antidote","rows":[{"indication":"Hyperkalaemia","dose":"1g according to triple regimen","bolus_dilution":"Undiluted","bolus_rate":"10 min","remarks":"1g=93mg of elemental calcium. Max rate: 1.5ml/min Not for SC/IM injection."},{"indication":"Hypocalcaemia","dose":"1-2g over 10 min, repeat hourly until symptoms resolvedIV infusion:5-20mg/kg/hr","bolus_dilution":"Undiluted","bolus_rate":"10 min","cont_drugvol":"1g (10ml)","cont_diluent_rate":"100ml NS","cont_maxconc":"20mg/ml"}],"tags":["calcium gluconate","antidote"],"quickInfo":"1g according to triple regimen"},{"id":15,"name":"Cefazolin","strength":"1g/vial","category":"other","rows":[{"indication":"Susceptible infections","dose":"1-1.5g Q8hr","bolus_dilution":"5ml NS","bolus_rate":"5 min","cont_drugvol":"1g + 4ml WFI","cont_diluent_rate":"100ml NS over 30 min"}],"tags":["cefazolin","other"],"quickInfo":"1-1.5g Q8hr"},{"id":16,"name":"Cefoperazone","strength":"1g/vial (Cefobid)","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"1-2q Q12hr","bolus_dilution":"10ml NS","bolus_rate":"5 min","cont_drugvol":"1g + 5ml WFI","cont_diluent_rate":"100ml NS over 30 min","cont_maxconc":"50mg/ml"}],"tags":["cefoperazone","antibiotic"],"quickInfo":"1-2q Q12hr"},{"id":17,"name":"Ceftazidime","strength":"1g/vial (Fortum)","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"1-2g Q8hr","bolus_dilution":"10ml WFI","bolus_rate":">3 min","cont_drugvol":"1g + 10ml WFI","cont_diluent_rate":"100ml NS over 30 min","cont_maxconc":"100mg/ml"}],"tags":["ceftazidime","antibiotic"],"quickInfo":"1-2g Q8hr"},{"id":18,"name":"Ceftriaxone","strength":"1g/vial (Rocephine)","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"2g Q12-24hr","cont_drugvol":"1g + 9.6ml WFI","cont_diluent_rate":"100ml NS over 30 min","cont_maxconc":"40mg/ml","remarks":"Do not add to solutions containing calcium e.g. HM, may form precipitate."}],"tags":["ceftriaxone","antibiotic"],"quickInfo":"2g Q12-24hr"},{"id":19,"name":"Cefuroxime","strength":"750mg/vial","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"0.75-1.5g Q8hr","bolus_dilution":"16ml WFI","bolus_rate":"3 min","cont_drugvol":"1.5g + 16ml WFI","cont_diluent_rate":"100ml NS over 30 min","cont_maxconc":"30mg/ml"}],"tags":["cefuroxime","antibiotic"],"quickInfo":"0.75-1.5g Q8hr"},{"id":20,"name":"Ciprofloxacin","strength":"200mg/100ml","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"400mg Q12hr","cont_drugvol":"Undiluted","cont_diluent_rate":"Over 60 min (per 200mg)","remarks":"Protect from light."}],"tags":["ciprofloxacin","antibiotic"],"quickInfo":"400mg Q12hr"},{"id":21,"name":"Chlorpheniramine Maleate","strength":"10mg/ml","category":"other","rows":[{"indication":"Allergic reaction","dose":"10mg Q8hr","bolus_dilution":"Undiluted","bolus_rate":"1 min","remarks":"May administer via IM/SC."}],"tags":["chlorpheniramine maleate","other"],"quickInfo":"10mg Q8hr"},{"id":22,"name":"Clindamycin","strength":"300mg/2ml","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"0.6-2.7g/day in divided doses(Max: 4.8g/day)","cont_drugvol":"Dose required","cont_diluent_rate":"100ml NS over 30 min","cont_maxconc":"18mg/ml","remarks":"Max rate: 30mg/min"}],"tags":["clindamycin","antibiotic"],"quickInfo":"0.6-2.7g/day in divided doses(Max: 4.8g/day)"},{"id":23,"name":"Cloxacillin","strength":"500mg/vial","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"250-500mg Q6hr (Max: 6g/day)","cont_drugvol":"0.5g + 4.9ml WFI","cont_diluent_rate":"50-100ml NS over 30 min","cont_maxconc":"250mg/ml","remarks":"Rapid IV prones to cause thrombophlebitis."}],"tags":["cloxacillin","antibiotic"],"quickInfo":"250-500mg Q6hr (Max: 6g/day)"},{"id":24,"name":"Dexamethasone","strength":"8mg/2ml","category":"other","rows":[{"indication":"Anti-inflammatory/ anti-emetic","dose":"Dose based on severity and response","bolus_dilution":"Undiluted","bolus_rate":"5 min","remarks":"Rapid injection is associated with a high incidence of perineal discomfort."}],"tags":["dexamethasone","other"],"quickInfo":"Dose based on severity and response"},{"id":25,"name":"Diazepam","strength":"10mg/2ml","category":"sedation","rows":[{"indication":"Seizure","dose":"0.15-0.3mg/kg (Max: 10mg/dose)","bolus_dilution":"Undiluted","bolus_rate":">2 min","remarks":"Do not give by IV infusion."},{"indication":"Sympathomimetic overdose","dose":"Refer antidotes guidelines"}],"tags":["diazepam","sedation"],"quickInfo":"0.15-0.3mg/kg (Max: 10mg/dose)"},{"id":26,"name":"Digoxin","strength":"500mcg/2ml","category":"cardiac","rows":[{"indication":"AF in failure","dose":"Loading dose: 0.25-0.5mg stat (Max: 1.5mg/day) Maintenance dose: 0.125-0.25mg OD","bolus_dilution":"50ml NS","bolus_rate":"30 min","remarks":"Use of <4 fold volume of diluent may cause precipitation."}],"tags":["digoxin","cardiac"],"quickInfo":"Loading dose: 0.25-0.5mg stat (Max: 1.5mg/day) Maintenance dose: 0.125-0.25mg OD"},{"id":27,"name":"Diclofenac Sodium","strength":"75mg/3ml","category":"other","rows":[{"indication":"Analgesia","dose":"Deep IM: 75mg Q12hr (Max: 2 days)","remarks":"Use different site of injection."}],"tags":["diclofenac sodium","other"],"quickInfo":"Deep IM: 75mg Q12hr (Max: 2 days)"},{"id":28,"name":"Ephedrine HCL","strength":"30mg/ml","category":"vasopressor","rows":[{"indication":"Hypotension, anaesthesia induced","dose":"2-25mg every 5-10 min (Max: 50mg/day)","bolus_dilution":"1ml + 9ml NS","bolus_rate":"1 min","remarks":"Incompatible with thiopental, phenobarbital, hydrocortisone."}],"tags":["ephedrine hcl","vasopressor"],"quickInfo":"2-25mg every 5-10 min (Max: 50mg/day)"},{"id":29,"name":"Esomeprazole","strength":"40mg/vial","category":"other","rows":[{"indication":"UGIB","dose":"80mg stat, followed by 8mg/hr for 72hr","bolus_dilution":"80mg + 10ml NS","bolus_rate":"<6 min","cont_drugvol":"80mg","cont_diluent_rate":"40ml NS","cont_maxconc":"1.6mg/ml","remarks":"Do not co-administer with other drugs."}],"tags":["esomeprazole","other"],"quickInfo":"80mg stat, followed by 8mg/hr for 72hr"},{"id":30,"name":"Etomidate","strength":"20mg/10ml","category":"sedation","rows":[{"indication":"Intubation","dose":"0.2-0.6mg/kg","bolus_dilution":"Undiluted","bolus_rate":"1 min"},{"indication":"Procedural sedation","dose":"0.1-0.2mg/kg","bolus_dilution":"Undiluted","bolus_rate":"1 min"}],"tags":["etomidate","sedation"],"quickInfo":"0.2-0.6mg/kg"},{"id":31,"name":"Fentanyl Citrate","strength":"0.1mg/2ml","category":"sedation","rows":[{"indication":"Pain Management","dose":"25-50mcg PRN or 0.35-0.5mcg/kg","bolus_dilution":"Undiluted","bolus_rate":"3 min","remarks":"Rapid infusion may result in skeletal muscle and chest wall rigidity."},{"indication":"Intubation","dose":"1-2mcg/kg"},{"indication":"Mechanical ventilation, Analgesia","dose":"0.7-10mcg/kg/hr","cont_drugvol":"0.2mg (4ml)","cont_diluent_rate":"4ml + 16ml NS or D5"},{"indication":"PSA","dose":"0.5-1.5mcg/kg, may repeat every 1-3 min","bolus_dilution":"Undiluted","bolus_rate":"3 min"}],"tags":["fentanyl citrate","sedation"],"quickInfo":"25-50mcg PRN or 0.35-0.5mcg/kg"},{"id":32,"name":"Flumazenil","strength":"0.5mg/5ml","category":"antidote","rows":[{"indication":"Reversal of procedural sedation","dose":"0.2mg over 15 sec, repeat at 1 min interval (Max: 1mg)","bolus_dilution":"Undiluted","bolus_rate":"15 sec","remarks":"Administer through a freely running IV infusion line into large vein to minimise pain at injection site."},{"indication":"Benzodiazepine overdose","dose":"Refer antidotes guidelines"}],"tags":["flumazenil","antidote"],"quickInfo":"0.2mg over 15 sec, repeat at 1 min interval (Max: 1mg)"},{"id":33,"name":"Frusemide","strength":"20mg/2ml","category":"other","rows":[{"indication":"APO/ fluid overload","dose":"IV Bolus: 20-40mg/dose(Max: 200mg/dose)IV infusion: 10-40mg/hr(Max: 80-160mg/hr)","bolus_dilution":"Undiluted","bolus_rate":"1-2 min","cont_drugvol":"80mg (8ml)","cont_diluent_rate":"8ml + 32ml NS(Max: 4mg/min)","cont_maxconc":"2mg/ml","remarks":"Rapid administration associated with ototoxicity.Protect from light."}],"tags":["frusemide","other"],"quickInfo":"IV Bolus: 20-40mg/dose(Max: 200mg/dose)IV infusion: 10-40mg/hr(Max: 80-160mg/hr)"},{"id":34,"name":"Gentamicin","strength":"80mg/2ml","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"Single daily dose: 5-7mg/kg OD Multiple daily dose: 2mg/kg loading, then 1.7mg/kg Q8hr","bolus_dilution":"Undiluted","bolus_rate":"3 min","cont_drugvol":"Dose required","cont_diluent_rate":"100ml NS over 30 min","cont_maxconc":"1mg/ml","remarks":"Inactivated by solution containing penicillin."}],"tags":["gentamicin","antibiotic"],"quickInfo":"Single daily dose: 5-7mg/kg OD Multiple daily dose: 2mg/kg loading, then 1.7mg/kg Q8hr"},{"id":35,"name":"Glyceryl Trinitrate","strength":"50mg/10ml","category":"cardiac","rows":[{"indication":"Angina/ hypertensive emergency","dose":"Start at 5mcg/min(Max: 400mcg/min for APO), 200mcg/min (other indications)","cont_drugvol":"30mg (6ml)","cont_diluent_rate":"6ml + 44ml NS"}],"tags":["glyceryl trinitrate","cardiac"],"quickInfo":"Start at 5mcg/min(Max: 400mcg/min for APO), 200mcg/min (other indications)"},{"id":36,"name":"Haloperidol","strength":"5mg/ml","category":"other","rows":[{"indication":"Acute psychosis","dose":"IM: 2.5-10mg as required","remarks":"Avoid IV injection."}],"tags":["haloperidol","other"],"quickInfo":"IM: 2.5-10mg as required"},{"id":37,"name":"Glucagon","strength":"1mg/ml","category":"other","rows":[{"indication":"CCB/ beta blocker overdose","dose":"Refer antidotes guidelines"}],"tags":["glucagon","other"],"quickInfo":"Refer antidotes guidelines"},{"id":38,"name":"Heparin Sodium (Heparinol®-5000)","strength":"25000IU/5ml","category":"thrombolytic","rows":[{"indication":"Treatment of DVT/PE","dose":"80 units/kg (max 5000 units) IV bolus, followed by IVI 18 units/kg/hr (max 1000 units/hr)","bolus_dilution":"Undiluted","bolus_rate":"1 min","cont_drugvol":"5ml (25000 IU)","cont_diluent_rate":"5ml + 45ml NS","cont_maxconc":"500 IU/ml","remarks":"Refer heparin infusion protocol. Avoid IM use."},{"indication":"Acute coronary syndrome","dose":"60 units/kg (max 4000 units) IV bolus, followed by IVI 12 units/kg/hr (max 1000 units/hr)"},{"indication":"Heparin lock flush solution","dose":"<10kg: 10 units/ml >10kg: 100 units/ml","remarks":"Preparation: Dilute 1ml (5000 IU) with 500ml NS"}],"tags":["heparin sodium (heparinol®-5000)","thrombolytic"],"quickInfo":"80 units/kg (max 5000 units) IV bolus, followed by IVI 18 units/kg/hr (max 1000 units/hr)"},{"id":39,"name":"Human Albumin","strength":"20%","category":"other","rows":[{"indication":"Fluid replacement/ Hypoalbuminemia","dose":"*Usually 1 bottle (50ml) over 4 hr","cont_diluent_rate":"1ml/min in normal plasma volume patients; 2-3ml/min in hypoproteinemia","remarks":"Dilution from 20% to 5%: 50ml of 20% + 150ml NSDilution done with iso-osmotic electrolyte solution such as NS. Do not use WFI as diluent, risk of potentially fatal hemolysis & ARF. Rapid infusion may cause vascular overload."}],"tags":["human albumin","other"],"quickInfo":"*Usually 1 bottle (50ml) over 4 hr"},{"id":40,"name":"Hydralazine","strength":"20mg/ml","category":"other","rows":[{"indication":"Hypertensive emergency in pregnancy","dose":"IV Bolus: 5-10mg every 20-40 min as needed (Total max dose: 20mg)IV infusion: 0.5-10mg/hr","bolus_dilution":"Undiluted","bolus_rate":"5mg/min","cont_drugvol":"40mg (2ml)","cont_diluent_rate":"2ml + 38ml NS","remarks":"Not compatible with dextrose solution."}],"tags":["hydralazine","other"],"quickInfo":"IV Bolus: 5-10mg every 20-40 min as needed (Total max dose: 20mg)IV infusion: 0.5-10mg/hr"},{"id":41,"name":"Hydroxocobalamin","strength":"5g","category":"other","rows":[{"indication":"Cyanide poisoning","dose":"Refer antidotes guidelines"}],"tags":["hydroxocobalamin","other"],"quickInfo":"Refer antidotes guidelines"},{"id":42,"name":"Hydrocortisone Sodium Succinate","strength":"100mg/vial","category":"respiratory","rows":[{"indication":"Glucocorticoid therapy/ Anti-inflammatory","dose":"Dosed based on severity and patient response (usually 50-100mg Q6-8hr)","bolus_dilution":"100mg + 2ml WFI","bolus_rate":"1 min","cont_drugvol":"100mg + 2ml WFI","cont_diluent_rate":"100ml NS over 30 min"}],"tags":["hydrocortisone sodium succinate","respiratory"],"quickInfo":"Dosed based on severity and patient response (usually 50-100mg Q6-8hr)"},{"id":43,"name":"Hyoscine butylbromide","strength":"20mg/ml","category":"other","rows":[{"indication":"Gastrointestinal spasm","dose":"IV/IM/SC: 10-20mg/dose","bolus_dilution":"Undiluted","bolus_rate":"1 min"}],"tags":["hyoscine butylbromide","other"],"quickInfo":"IV/IM/SC: 10-20mg/dose"},{"id":44,"name":"Ketamine","strength":"10mg/ml","category":"sedation","rows":[{"indication":"Intubation","dose":"Induction: 1-2mg/kg stat","bolus_dilution":"Undiluted","bolus_rate":"1 min","cont_diluent_rate":"Dilute in 50ml NS if using 50mg/ml","remarks":"10mg/ml is made isotonic with NS. Do not further dilute."},{"indication":"PSA","dose":"0.2-1mg/kg/dose","bolus_dilution":"Undiluted","bolus_rate":"1 min"}],"tags":["ketamine","sedation"],"quickInfo":"Induction: 1-2mg/kg stat"},{"id":45,"name":"Labetalol","strength":"25mg/5ml","category":"cardiac","rows":[{"indication":"Hypertensive emergency","dose":"IV Bolus: 10-25mg, repeat every 10 min as required IV infusion: 0.5-2mg/min (Total max dose: 300mg)","bolus_dilution":"Undiluted","bolus_rate":"10mg/min","cont_drugvol":"100mg (20ml)","cont_diluent_rate":"20ml + 30ml NS","remarks":"Can run undiluted."}],"tags":["labetalol","cardiac"],"quickInfo":"IV Bolus: 10-25mg, repeat every 10 min as required IV infusion: 0.5-2mg/min (Total max dose: 300mg)"},{"id":46,"name":"Levetiracetam","strength":"500mg/5ml","category":"neuro","rows":[{"indication":"Seizure prophylaxis","dose":"20mg/kg","cont_drugvol":"500mg (5ml)","cont_diluent_rate":"100ml NS over 60 min"},{"indication":"Status epilepticus","dose":"60mg/kg as single dose (Max: 4.5g)","cont_drugvol":"Required dose","cont_diluent_rate":"100ml NS over 30 min"}],"tags":["levetiracetam","neuro"],"quickInfo":"20mg/kg"},{"id":47,"name":"Lignocaine HCI","strength":"100mg/5ml","category":"other","rows":[{"indication":"VF/ pulseless VT","dose":"IV Bolus: 1-1.5mg/kg, repeat 0.5-0.75mg/kg every 10 min if refractory VT(Max: 3mg/kg)IV infusion: 1-4mg/min","bolus_dilution":"Undiluted","bolus_rate":"3 min","cont_drugvol":"200mg (10ml)","cont_diluent_rate":"50ml NS","remarks":"IV bolus to be given slowly."}],"tags":["lignocaine hci","other"],"quickInfo":"IV Bolus: 1-1.5mg/kg, repeat 0.5-0.75mg/kg every 10 min if refractory VT(Max: 3mg/kg)IV infusion: 1-4mg/min"},{"id":48,"name":"Magnesium Sulphate","strength":"2.47g/5ml","category":"cardiac","rows":[{"indication":"AEBA","dose":"2g stat","bolus_dilution":"4ml + 16ml NS","bolus_rate":"20 min","remarks":"Elemental Mg2+= 2mmol/ml. Asystole and hypotension may occur if rapid administration."},{"indication":"Torsade de pointes","dose":"1-2g","bolus_dilution":"50ml NS","bolus_rate":"15 min"},{"indication":"Hypomagnesemia","dose":"1-2g","cont_drugvol":"2g (4ml)","cont_diluent_rate":"50ml NS over 1 hr"},{"indication":"Pre-eclampsia/ Eclampsia","dose":"IM: 5g each buttock","bolus_dilution":"Undiluted"},{"dose":"IV: 4g over 20 min, followed by 1-2g/hr (Max: 40g/24hr)","bolus_dilution":"8ml + 12ml NS","bolus_rate":"20 min","cont_drugvol":"20g (40ml)","cont_diluent_rate":"40ml + 460ml NS over 24 hr"}],"tags":["magnesium sulphate","cardiac"],"quickInfo":"2g stat"},{"id":49,"name":"Methylprednisolone Sodium Succinate","strength":"0.5g/vial, 1g/vial","category":"other","rows":[{"indication":"Anti-inflammatory","dose":"Dose based on severity and patient response","cont_drugvol":"500mg + 7.8ml WFI","cont_diluent_rate":"50ml NS over 30 min","remarks":"Hypotension, cardiac arrhythmia, and sudden death have been reported in patients given high-dose methylpred IV push over <10 min."}],"tags":["methylprednisolone sodium succinate","other"],"quickInfo":"Dose based on severity and patient response"},{"id":50,"name":"Metoclopramide","strength":"10mg/2ml","category":"other","rows":[{"indication":"Anti-emetics","dose":"10mg Q8hr","bolus_dilution":"Undiluted","bolus_rate":"2 min","remarks":"Rapid IV injection may be associated with a transient (but intense) feeling of anxiety, restlessness, and then drowsiness."}],"tags":["metoclopramide","other"],"quickInfo":"10mg Q8hr"},{"id":51,"name":"Metronidazole","strength":"500mg/100ml","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"500mg Q8hr","cont_drugvol":"500mg (100ml)","cont_diluent_rate":"Undiluted over 30 min"}],"tags":["metronidazole","antibiotic"],"quickInfo":"500mg Q8hr"},{"id":52,"name":"Midazolam","strength":"1mg/ml, 5mg/ml","category":"sedation","rows":[{"indication":"Intubation","dose":"0.05-0.2mg/kg/dose","bolus_dilution":"5ml NS","bolus_rate":"2 min","remarks":"Consider dose reduction in elderly, COPD, and debilitated patients. Only dilute 5mg/ml."},{"indication":"Mechanical ventilation, Sedation","dose":"0.02-0.1mg/kg/hr","cont_drugvol":"20mg (4ml)","cont_diluent_rate":"4ml + 16ml NS or D5"},{"indication":"Status epilepticus","dose":"IM: 10mg (>40kg), 5mg (13-40kg)","bolus_dilution":"Undiluted"},{"dose":"Loading: 0.2mg/kg (Max: 10mg) Maintenance: 0.05-0.6mg/kg/hr","bolus_dilution":"5ml NS","bolus_rate":"2 min","cont_drugvol":"20mg (4ml)","cont_diluent_rate":"4ml + 16ml NS or D5"}],"tags":["midazolam","sedation"],"quickInfo":"0.05-0.2mg/kg/dose"},{"id":53,"name":"Morphine","strength":"10mg/ml","category":"sedation","rows":[{"indication":"Analgesia","dose":"IM/SC: 5-10mg Q4hr IV: 2.5-5mg Q3-4hr","bolus_dilution":"10ml NS","bolus_rate":"3 min","remarks":"Should not be given undiluted."},{"indication":"Mechanical ventilation, Analgesia","dose":"0.07-0.5mg/kg/hr","cont_drugvol":"20mg (2ml)","cont_diluent_rate":"2ml + 18ml NS or D5"}],"tags":["morphine","sedation"],"quickInfo":"IM/SC: 5-10mg Q4hr IV: 2.5-5mg Q3-4hr"},{"id":54,"name":"Naloxone HCL","strength":"0.4mg/ml","category":"antidote","rows":[{"indication":"Opiod overdose","dose":"Refer antidotes guidelines"}],"tags":["naloxone hcl","antidote"],"quickInfo":"Refer antidotes guidelines"},{"id":55,"name":"Neostigmine","strength":"2.5mg/ml","category":"other","rows":[{"indication":"Myasthenia gravis","dose":"IM/IV/SC: 0.5-2.5mg Q1-3hr","bolus_dilution":"Undiluted","bolus_rate":"1 min","remarks":"Refer antidotes guidelines for reversal of non-depolarising neuromuscular blockade."}],"tags":["neostigmine","other"],"quickInfo":"IM/IV/SC: 0.5-2.5mg Q1-3hr"},{"id":56,"name":"Omeprazole","strength":"40mg/Vial","category":"other","rows":[{"indication":"Acute stress ulceration","dose":"40mg Q12-24hr","bolus_dilution":"10ml NS","bolus_rate":"5 min"},{"indication":"Bleeding peptic ulcer","dose":"IV 80mg bolus, followed by 8mg/hr (4ml/hr)","bolus_dilution":"10ml NS","bolus_rate":"5 min","cont_drugvol":"80mg","cont_diluent_rate":"40ml NS"}],"tags":["omeprazole","other"],"quickInfo":"40mg Q12-24hr"},{"id":57,"name":"Oxytocin","strength":"10units/ ml","category":"other","rows":[{"indication":"Post delivery","dose":"IM: 5-10 units","bolus_dilution":"Undiluted","remarks":"If the mother has hypertension or heart disease."},{"indication":"Postpartum bleeding","dose":"10-40 units in IL NS infusion","cont_drugvol":"40 units (4ml)","cont_diluent_rate":"1000ml NS at 125ml/hr"}],"tags":["oxytocin","other"],"quickInfo":"IM: 5-10 units"},{"id":58,"name":"Pantoprazole","strength":"40mg/vial","category":"other","rows":[{"indication":"Acute stress ulceration","dose":"40mg Q12-24hr","bolus_dilution":"10ml NS","bolus_rate":"5 min","remarks":"Not compatible with midazolam."},{"indication":"Bleeding peptic ulcer","dose":"IV 80mg bolus, followed by 8mg/hr (4ml/hr)","bolus_dilution":"10ml NS","bolus_rate":"5 min","cont_drugvol":"80mg","cont_diluent_rate":"40ml NS"}],"tags":["pantoprazole","other"],"quickInfo":"40mg Q12-24hr"},{"id":59,"name":"Parecoxib","strength":"40mg/vial","category":"other","rows":[{"indication":"Analgesia","dose":"IM/IV: 40mg (Max daily dose: 80mg)","bolus_dilution":"2ml NS","bolus_rate":"2 min"}],"tags":["parecoxib","other"],"quickInfo":"IM/IV: 40mg (Max daily dose: 80mg)"},{"id":60,"name":"Pethidine","strength":"50mg/ml","category":"other","rows":[{"indication":"Analgesia","dose":"IM: 25-50mg statIV: 0.2-0.5mg/kg as single dose","bolus_dilution":"10ml NS","bolus_rate":"3 min"}],"tags":["pethidine","other"],"quickInfo":"IM: 25-50mg statIV: 0.2-0.5mg/kg as single dose"},{"id":61,"name":"Phenobarbitone","strength":"200mg/ml","category":"neuro","rows":[{"indication":"Status epilepticus","dose":"Loading dose: 15-20mg/kg Maintenance dose: 2mg/kg/day in divided dose, start 12 hr after loading dose","bolus_dilution":"100ml NS","bolus_rate":"30 min","remarks":"Max rate: 60mg/min"}],"tags":["phenobarbitone","neuro"],"quickInfo":"Loading dose: 15-20mg/kg Maintenance dose: 2mg/kg/day in divided dose, start 12 hr after loading dose"},{"id":62,"name":"Phenytoin","strength":"250mg/5ml","category":"neuro","rows":[{"indication":"Status epilepticus","dose":"Loading dose: 20mg/kg Maintenance: 100mg TDS","cont_diluent_rate":"100ml NS over <60 min","cont_maxconc":"100mg/ml","remarks":"Max rate: 50mg/min Stability of diluted solution at room temperature is 4 hr."}],"tags":["phenytoin","neuro"],"quickInfo":"Loading dose: 20mg/kg Maintenance: 100mg TDS"},{"id":63,"name":"Physostigmine","strength":"1mg/mL","category":"other","rows":[{"indication":"Anticholinergic toxicity","dose":"Refer antidotes guidelines"}],"tags":["physostigmine","other"],"quickInfo":"Refer antidotes guidelines"},{"id":64,"name":"Phytomenadione (Vitamin K)","strength":"10mg/ml","category":"thrombolytic","rows":[{"indication":"Overwarfarini-zation/ Hypopro-thrombinaemia","dose":"1-10mg Q24hr","bolus_dilution":"10ml NS","bolus_rate":"10 min","cont_diluent_rate":"50ml NS over 30 min","remarks":"Max rate: 1mg/min Avoid IM due to hematoma formation.Rapid injection may cause anaphylactic shock."}],"tags":["phytomenadione (vitamin k)","thrombolytic"],"quickInfo":"1-10mg Q24hr"},{"id":65,"name":"Piperacillin/ Tazobactam (Tazocin)","strength":"4.5g/vial","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"2.25g-4.5g Q6-12hr","cont_drugvol":"4.5g + 20ml WFI","cont_diluent_rate":"100ml NS over 30 min","cont_maxconc":"0.09g/ml","remarks":"Do not mix with other antibiotics especially Gentamicin."}],"tags":["piperacillin/ tazobactam (tazocin)","antibiotic"],"quickInfo":"2.25g-4.5g Q6-12hr"},{"id":66,"name":"Potassium Chloride","strength":"1g/10ml","category":"electrolyte","rows":[{"indication":"Hypokalemia","dose":"Dose to be individualized","cont_drugvol":"1g (10ml)","cont_diluent_rate":"100ml NS over 1 hr","cont_maxconc":"Central infusion: 3g in 100ml; Peripheral: 1g in 100ml","remarks":"Elemental K+ = 1.341mEq/ml. Max rate: Central infusion (0.5mEq/kg/hr); Peripheral infusion (0.3mEq/kg/hr) Must dilute before use, not for IV bolus."}],"tags":["potassium chloride","electrolyte"],"quickInfo":"Dose to be individualized"},{"id":67,"name":"Potassium Dihydrogen Phosphate","strength":"136.1mg/ml","category":"electrolyte","rows":[{"indication":"Hypo-phosphatemia","dose":"0.08-0.16mmol/kg over 6 hr (Max: 0.24mmol/kg/dose)","cont_drugvol":"1 vial","cont_diluent_rate":"100ml NS over 4-12 hr","remarks":"Must dilute before use, not for IV bolus."}],"tags":["potassium dihydrogen phosphate","electrolyte"],"quickInfo":"0.08-0.16mmol/kg over 6 hr (Max: 0.24mmol/kg/dose)"},{"id":68,"name":"Pralidoxime Chloride","strength":"500mg/20ml","category":"antidote","rows":[{"indication":"Organophosphate poisoning","dose":"Refer antidotes guidelines"}],"tags":["pralidoxime chloride","antidote"],"quickInfo":"Refer antidotes guidelines"},{"id":69,"name":"Prochloperazine Mesylate","strength":"12.5mg/ml","category":"other","rows":[{"indication":"Severe nausea/ vomiting/ vertigo","dose":"IM: 5-12.5mg Q6-8hr IV: 2.5-12.5mg PRN (Max: 40mg/day)","bolus_dilution":"Undiluted","bolus_rate":"5mg/min","remarks":"Deep IM is preferable. IV injection may cause hypotension."}],"tags":["prochloperazine mesylate","other"],"quickInfo":"IM: 5-12.5mg Q6-8hr IV: 2.5-12.5mg PRN (Max: 40mg/day)"},{"id":70,"name":"Procyclidine HCI","strength":"10mg/2ml","category":"other","rows":[{"indication":"EPS","dose":"IM/IV: 5-10mg","bolus_dilution":"Undiluted","bolus_rate":"3 min"}],"tags":["procyclidine hci","other"],"quickInfo":"IM/IV: 5-10mg"},{"id":71,"name":"Propofol","strength":"1% 200mg/20ml","category":"sedation","rows":[{"indication":"Intubation","dose":"<55yo: 2-2.5mg/kg >55yo: 1-1.5mg/kg","bolus_dilution":"Undiluted","bolus_rate":"10 sec","remarks":"Undiluted solution must use within 12 hr. Administer through a freely running IV infusion line into large vein to minimise pain at injection site."},{"indication":"PSA","dose":"1mg/kg followed by 0.5mg/kg every 3-5 min as needed","bolus_dilution":"Undiluted","bolus_rate":"10 sec"},{"indication":"Mechanical Ventilation, Sedation","dose":"0.3-3mg/kg/hr","cont_diluent_rate":"Undiluted"}],"tags":["propofol","sedation"],"quickInfo":"<55yo: 2-2.5mg/kg >55yo: 1-1.5mg/kg"},{"id":72,"name":"Protamine Sulphate","strength":"10mg/ml","category":"thrombolytic","rows":[{"indication":"Heparin, tinzaprin and enoxaparin overdose","dose":"Refer antidotes guidelines"}],"tags":["protamine sulphate","thrombolytic"],"quickInfo":"Refer antidotes guidelines"},{"id":73,"name":"Pyridoxine HCI","strength":"100mg/2mL","category":"other","rows":[{"indication":"Isoniazid/ Ethylene glycol poisoning","dose":"Refer antidotes guidelines"}],"tags":["pyridoxine hci","other"],"quickInfo":"Refer antidotes guidelines"},{"id":74,"name":"Ranitidine","strength":"50mg/2ml","category":"other","rows":[{"indication":"Peptic ulcer disease","dose":"IM/IV: 50mg Q6-8hrs(max: 400mg/day)","bolus_dilution":"20ml NS","bolus_rate":"5 min","remarks":"Max rate: 10mg/min Too rapid injection may cause bradycardia."}],"tags":["ranitidine","other"],"quickInfo":"IM/IV: 50mg Q6-8hrs(max: 400mg/day)"},{"id":75,"name":"Rocuronium","strength":"10mg/ml","category":"other","rows":[{"indication":"Intubation","dose":"Induction: 0.6-1.2mg/kg Maintenance: 0.1-0.2mg/kg","bolus_dilution":"Undiluted","bolus_rate":"1 min"}],"tags":["rocuronium","other"],"quickInfo":"Induction: 0.6-1.2mg/kg Maintenance: 0.1-0.2mg/kg"},{"id":76,"name":"Sodium Valproate","strength":"400mg/vial","category":"neuro","rows":[{"indication":"Status epilepticus","dose":"Loading dose: 20-40mg/kg IV infusion: 1.5-6mg/kg/hr (Max: 60mg/kg/day)","bolus_dilution":"4ml Solvent provided","bolus_rate":"3-5 min","cont_drugvol":"Required dose","cont_diluent_rate":"50ml NS over 60 min","remarks":"Max rate: 20mg/min Avoid IM route."}],"tags":["sodium valproate","neuro"],"quickInfo":"Loading dose: 20-40mg/kg IV infusion: 1.5-6mg/kg/hr (Max: 60mg/kg/day)"},{"id":77,"name":"Streptokinase","strength":"1500,000 units (1.5 MU)","category":"thrombolytic","rows":[{"indication":"STEMI","dose":"1.5 MU over 60 min","bolus_dilution":"100ml NS","bolus_rate":"60 min","remarks":"Do not shake the vial while reconstituting."},{"indication":"Pulmonary embolism","dose":"Loading dose: 250,000 units (16.67ml) over 30 min Maintenance dose: 100,000 units/hr (6.67ml/hr) for 12-24 hr","cont_drugvol":"1.5 MU","cont_diluent_rate":"100ml NS","remarks":"Accelerated regime: 1.5 MU over 2 hr."}],"tags":["streptokinase","thrombolytic"],"quickInfo":"1.5 MU over 60 min"},{"id":78,"name":"Suxamethonium","strength":"100mg/2ml","category":"other","rows":[{"indication":"Intubation","dose":"1-1.5mg/kg","bolus_dilution":"Undiluted","bolus_rate":"30 sec","remarks":"Use actual body weight for obese patient."}],"tags":["suxamethonium","other"],"quickInfo":"1-1.5mg/kg"},{"id":79,"name":"Tenecteplase","strength":"10,000 units/50mg (Metalyse)","category":"thrombolytic","rows":[{"indication":"STEMI Pulmonary embolism (off label)","dose":"<60kg: 30mg≥60kg - <70kg: 35mg ≥70kg - <80kg: 40mg ≥80kg - <90kg: 45mg ≥90kg: 50mg","bolus_dilution":"10ml WFI","bolus_rate":"5 sec","remarks":"Do not shake the vial while reconstituting."}],"tags":["tenecteplase","thrombolytic"],"quickInfo":"<60kg: 30mg≥60kg - <70kg: 35mg ≥70kg - <80kg: 40mg ≥80kg - <90kg: 45mg ≥90kg: 50mg"},{"id":80,"name":"Thiamine","strength":"100mg/ml","category":"other","rows":[{"indication":"Alcohol withdrawal syndrome","dose":"IV/IM: 100-200mg OD for 3-5 days followed by 100mg TDS for 1-2 weeks then 100mg OD","bolus_dilution":"Undiluted","bolus_rate":"5 min","remarks":"Local injection reactions may be minimized by slow administration into larger and more proximal vein."}],"tags":["thiamine","other"],"quickInfo":"IV/IM: 100-200mg OD for 3-5 days followed by 100mg TDS for 1-2 weeks then 100mg OD"},{"id":81,"name":"Thiopentone","strength":"500mg/vial","category":"other","rows":[{"indication":"Status epilepticus","dose":"75-250mg/dose","bolus_dilution":"20ml NS","bolus_rate":"20 sec"},{"indication":"Intubation","dose":"3-6mg/kg/dose","bolus_dilution":"20ml NS","bolus_rate":"20 sec","cont_drugvol":"500mg","cont_diluent_rate":"50ml NS"}],"tags":["thiopentone","other"],"quickInfo":"75-250mg/dose"},{"id":82,"name":"Tranexamic acid","strength":"500mg/5ml","category":"thrombolytic","rows":[{"indication":"Haemorrhage","dose":"0.5-1g Q8hr","bolus_dilution":"Undiluted","bolus_rate":"5 min","cont_drugvol":"Required dose","cont_diluent_rate":"50ml NS over 30 min","remarks":"Do not inject more rapidly than 100mg/min to avoid hypotension."},{"indication":"Trauma","dose":"1g stat, followed by 1g over 8hr","bolus_dilution":"Undiluted","bolus_rate":"10 min","cont_drugvol":"1000mg (10ml)","cont_diluent_rate":"100ml NS over 8 hr"}],"tags":["tranexamic acid","thrombolytic"],"quickInfo":"0.5-1g Q8hr"},{"id":83,"name":"Vancomycin","strength":"0.5g/Vial","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"15-20mg/kg/dose Q8-12hr","cont_drugvol":"500mg + 10ml WFI","cont_diluent_rate":"At least 100ml NS over 2 hr","cont_maxconc":"5mg/ml","remarks":"If maculopapular rash appears, slow infusion and inform doctor."}],"tags":["vancomycin","antibiotic"],"quickInfo":"15-20mg/kg/dose Q8-12hr"},{"id":84,"name":"Verapamil","strength":"5mg/2ml","category":"cardiac","rows":[{"indication":"SVT","dose":"2-5mg over 2-3 min, 5-10mg may be given after 15-30 min (Max: 20-30mg)","bolus_dilution":"5ml NS","bolus_rate":"2 min"}],"tags":["verapamil","cardiac"],"quickInfo":"2-5mg over 2-3 min, 5-10mg may be given after 15-30 min (Max: 20-30mg)"},{"id":85,"name":"Dobutamine","strength":"250mg/5ml","category":"vasopressor","rows":[{"indication":"Any shock/ unstable bradycardia","dose":"Start 2.5-40mcg/kg/min or 2.5-40ml/hr","cont_drugvol":"3mg/kg","cont_diluent_rate":"Total 50ml NS/D5","remarks":"Contraindicated in hypovolaemia."}],"tags":["dobutamine","vasopressor"],"quickInfo":"Start 2.5-40mcg/kg/min or 2.5-40ml/hr"},{"id":86,"name":"Dopamine","strength":"200mg/5ml","category":"vasopressor","rows":[{"indication":"Any shock/ unstable bradycardia","dose":"Start 2-20mcg/kg/min or 2-20ml/hr","cont_drugvol":"3mg/kg","cont_diluent_rate":"Total 50ml NS/D5","remarks":"Monitor urine output if infusion >50mcg/kg/min."}],"tags":["dopamine","vasopressor"],"quickInfo":"Start 2-20mcg/kg/min or 2-20ml/hr"},{"id":87,"name":"Fluconazole","strength":"100mg/50ml","category":"antibiotic","rows":[{"indication":"Susceptible infections","dose":"200-800mg Q24hr","cont_drugvol":"100mg (50ml)","cont_diluent_rate":"50ml (undiluted) over 30mins Max rate: 200mg/hr"}],"tags":["fluconazole","antibiotic"],"quickInfo":"200-800mg Q24hr"},{"id":88,"name":"Sodium bicarbonate","strength":"8.4% (84mg/ml = 1mmol/ml)","category":"antidote","rows":[{"indication":"CPR","dose":"1-2mmol/kg","bolus_dilution":"Undiluted","bolus_rate":"2mins","remarks":"May repeat 50mmol every 5-10mins if necessary."},{"indication":"Hyperkalaemia","bolus_dilution":"50ml","bolus_rate":"5mins","cont_drugvol":"150ml","cont_diluent_rate":"1000ml D5 over 4hrs"},{"indication":"Metabolic acidosis in renal disease","dose":"0.3 x Base deficit x wt (kg)","cont_drugvol":"100ml","cont_diluent_rate":"100ml NS/D5 over 1-4hrs","remarks":"Avoid if pH >7.2."},{"indication":"TCA/ Salicylate poisoning","dose":"Refer antidotes guidelines"}],"tags":["sodium bicarbonate","antidote"],"quickInfo":"1-2mmol/kg"}];

// ─── HOSPITAL BINTULU ETD — PAEDIATRIC DRUG DILUTION ────
const BINTULU_PAEDS = [{"name":"Ketamine Atropine","dilution":"","dose":"1-4mg/kg 0.02mg/kg (Give together)","remarks":"Minimum 0.1mg Maximum 0.6mg","category":"sedation","tags":["ketamine atropine","sedation"],"id":1,"quickInfo":"1-4mg/kg 0.02mg/kg (Give together)"},{"name":"Midazolam","dilution":"","dose":"0.1-0.2mg/kg","remarks":"Maximum 0.5mg/kg","category":"sedation","tags":["midazolam","sedation"],"id":2,"quickInfo":"0.1-0.2mg/kg"},{"name":"IVI Midamorphine","dilution":"Dilute in 50cc D5% -3mg/kg of Midazolam -0.5mg/kg of Morphine","dose":"Run 1-4mls/hour","remarks":"1ml/hr -1mcg/kg/min of IVI Midazolam -10mcg/kg/hr of IVI Morphine","category":"sedation","tags":["ivi midamorphine","sedation"],"id":3,"quickInfo":"Run 1-4mls/hour"},{"name":"Dopamine","dilution":"3mg/kg in 50cc D5%","dose":"Run 1-2mls/hr","remarks":"10-20mcg/kg/min","category":"vasopressor","tags":["dopamine","vasopressor"],"id":4,"quickInfo":"Run 1-2mls/hr"},{"name":"Dobutamine","dilution":"3mg/kg in 50cc D5%","dose":"Run 1-2mls/hr","remarks":"10-20mcg/kg/min","category":"vasopressor","tags":["dobutamine","vasopressor"],"id":5,"quickInfo":"Run 1-2mls/hr"},{"name":"Noradrenaline","dilution":"4mg in 50cc D5%","dose":"Run 0.05-0.5mcg/kg/min","remarks":"Maximum up to 2mcg/kg/min","category":"vasopressor","tags":["noradrenaline","vasopressor"],"id":6,"quickInfo":"Run 0.05-0.5mcg/kg/min"},{"name":"Adrenaline","dilution":"3mg in 50cc D5%","dose":"Run 0.05-0.5mcg/kg/min","remarks":"Maximum up to 2mcg/kg/min","category":"vasopressor","tags":["adrenaline","vasopressor"],"id":7,"quickInfo":"Run 0.05-0.5mcg/kg/min"},{"name":"MDI Salbutamol","dilution":"","dose":"4-6puffs (<6yo) 8-12puffs (>6yo)","remarks":"Nebulization (VN) 0.5:3.5 (<6yo) 1:3 (>6yo)","category":"respiratory","tags":["mdi salbutamol","respiratory"],"id":8,"quickInfo":"4-6puffs (<6yo) 8-12puffs (>6yo)"},{"name":"MgSO4 (loading dose)","dilution":"Dilute 50mg/kg (max 2g/dose) in 20cc NS","dose":"Loading over 20-30minutes","remarks":"","category":"respiratory","tags":["mgso4 (loading dose)","respiratory"],"id":9,"quickInfo":"Loading over 20-30minutes"},{"name":"Terbutaline","dilution":"Dilute 1 vial (500mcg) in 50cc NS","dose":"Run 5-10mcg/kg/hr","remarks":"1ml = 10mcg","category":"respiratory","tags":["terbutaline","respiratory"],"id":10,"quickInfo":"Run 5-10mcg/kg/hr"},{"name":"Oral or IV Dexamethasone","dilution":"","dose":"0.3-0.6mg/kg","remarks":"Single dose","category":"respiratory","tags":["oral or iv dexamethasone","respiratory"],"id":11,"quickInfo":"0.3-0.6mg/kg"},{"name":"Neb Budesonide","dilution":"","dose":"2mg stat","remarks":"Single dose","category":"respiratory","tags":["neb budesonide","respiratory"],"id":12,"quickInfo":"2mg stat"},{"name":"Neb Adrenaline","dilution":"","dose":"0.4ml/kg of Adrenaline 1:1000","remarks":"Maximum 5mg","category":"vasopressor","tags":["neb adrenaline","vasopressor"],"id":13,"quickInfo":"0.4ml/kg of Adrenaline 1:1000"},{"name":"Rectal Diazepam","dilution":"","dose":"2 yo and above: 0.5mg/kg","remarks":"Maximum 10mg","category":"sedation","tags":["rectal diazepam","sedation"],"id":14,"quickInfo":"2 yo and above: 0.5mg/kg"},{"name":"IV Diazepam","dilution":"","dose":"0.25mg/kg slow bolus","remarks":"Maximum 10mg","category":"sedation","tags":["iv diazepam","sedation"],"id":15,"quickInfo":"0.25mg/kg slow bolus"},{"name":"IV Midazolam","dilution":"","dose":"0.5mg/kg","remarks":"Maximum 10mg","category":"sedation","tags":["iv midazolam","sedation"],"id":16,"quickInfo":"0.5mg/kg"},{"name":"IV Phenytoin","dilution":"20mg/kg in 50cc NS","dose":"Loading over 30min","remarks":"Maximum 50mg/min","category":"neuro","tags":["iv phenytoin","neuro"],"id":17,"quickInfo":"Loading over 30min"},{"name":"IV Phenobarbitone","dilution":"20mg/kg in 50cc NS","dose":"Loading over 30min","remarks":"Maximum 100mg/min","category":"neuro","tags":["iv phenobarbitone","neuro"],"id":18,"quickInfo":"Loading over 30min"}];

// ─── WEIGHT-BASED CALCULATOR DATA (traceable to uploaded protocols) ────
const CALC_DRUGS = [{"id":"a_alteplase","group":"adult","name":"Alteplase","indication":"Acute ischaemic stroke","type":"perkg","dosePerKg":0.9,"unit":"mg","route":"10% bolus + 90% over 60 min","maxDose":90,"maxNote":"Max 90 mg","source":"HSAJB ED Infusions","category":"thrombolytic"},{"id":"a_amiodarone","group":"adult","name":"Amiodarone","indication":"Loading (arrhythmia)","type":"perkg","dosePerKg":5,"unit":"mg","route":"Infuse over 20–120 min (D5% only)","source":"HSAJB ED Infusions","category":"cardiac"},{"id":"a_aminophylline","group":"adult","name":"Aminophylline","indication":"Loading (bronchospasm)","type":"perkg","dosePerKg":5,"unit":"mg","route":"In 100ml NS over 20–30 min","note":"Skip if on oral theophylline","source":"HSAJB ED Infusions","category":"respiratory"},{"id":"a_ketamine_rsi","group":"adult","name":"Ketamine (RSI)","indication":"Induction / intubation","type":"range","doseLow":1,"doseHigh":2,"unit":"mg","route":"IV","source":"HSAJB ED Infusions","category":"sedation"},{"id":"a_ketamine_psa","group":"adult","name":"Ketamine (PSA)","indication":"Procedural sedation","type":"range","doseLow":0.5,"doseHigh":1,"unit":"mg","route":"IV, repeat ⅓ dose q5–10 min","source":"HSAJB ED Infusions","category":"sedation"},{"id":"a_lignocaine","group":"adult","name":"Lignocaine","indication":"Stable VT (bolus)","type":"perkg","dosePerKg":1,"unit":"mg","route":"IV over 3 min","maxPerKg":3,"maxNote":"Max 3 mg/kg","source":"HSAJB ED Infusions","category":"cardiac"},{"id":"a_mannitol","group":"adult","name":"Mannitol 20%","indication":"Raised ICP","type":"perkg","dosePerKg":1,"unit":"g","route":"Over 30–60 min","source":"HSAJB ED Infusions","category":"neuro"},{"id":"a_nac","group":"adult","name":"N-Acetylcysteine","indication":"Paracetamol OD — Phase 1","type":"perkg","dosePerKg":150,"unit":"mg","route":"In 200ml D5% over 15–60 min","maxDose":15000,"maxNote":"Max 15 g","source":"HSAJB ED Infusions","category":"antidote"},{"id":"a_heparin_bolus","group":"adult","name":"Heparin (UFH) bolus","indication":"DVT / PE","type":"perkg","dosePerKg":80,"unit":"IU","route":"IV bolus","note":"Then 18 IU/kg/hr infusion","source":"HSAJB ED Infusions","category":"thrombolytic"},{"id":"a_phenytoin","group":"adult","name":"Phenytoin","indication":"Seizure (loading)","type":"range","doseLow":15,"doseHigh":20,"unit":"mg","route":"In 100ml NS over 60 min","maxDose":1500,"maxNote":"Max 1.5 g · rate ≤50 mg/min","source":"HSAJB ED Infusions","category":"neuro"},{"id":"a_hypertonic","group":"adult","name":"Hypertonic Saline 3%","indication":"Raised ICP","type":"range","doseLow":3,"doseHigh":5,"unit":"ml","route":"Over 30–60 min (prefer CVL)","source":"HSAJB ED Infusions","category":"neuro"},{"id":"a_albumin","group":"adult","name":"Human Albumin 4%","indication":"Dengue shock","type":"range","doseLow":10,"doseHigh":20,"unit":"ml","route":"Over 1 hour","source":"HSAJB ED Infusions","category":"other"},{"id":"kp_diazepam_iv","group":"paeds","name":"Diazepam","indication":"Status epilepticus","type":"perkg","unit":"mg","route":"Slow IV bolus at 2 mg/min","source":"Paeds Protocol 5th Ed (2025) Ch.47","category":"neuro","dosePerKg":0.2,"maxDose":10,"maxNote":"Max 10 mg"},{"id":"kp_midazolam_iv","group":"paeds","name":"Midazolam","indication":"Status epilepticus (bolus)","type":"perkg","unit":"mg","route":"Slow IV bolus at 2 mg/min","source":"Paeds Protocol 5th Ed (2025) Ch.47","category":"neuro","dosePerKg":0.2,"maxDose":10,"maxNote":"Max 10 mg"},{"id":"kp_midazolam_in","group":"paeds","name":"Midazolam","indication":"Seizure (intranasal)","type":"perkg","unit":"mg","route":"Intranasal","source":"Paeds Protocol 5th Ed (2025) Ch.47","category":"neuro","dosePerKg":0.2,"maxDose":10,"maxNote":"Max 10 mg"},{"id":"kp_phenytoin","group":"paeds","name":"Phenytoin","indication":"Status epilepticus (loading)","type":"perkg","unit":"mg","route":"IV in NS only, over 20–30 min, cardiac monitor","source":"Paeds Protocol 5th Ed (2025) Ch.47","category":"neuro","dosePerKg":20,"maxDose":1250,"maxNote":"Max 1.25 g · max conc 10 mg/mL"},{"id":"kp_phenobarb","group":"paeds","name":"Phenobarbitone","indication":"Status epilepticus (loading)","type":"perkg","unit":"mg","route":"IV at 25–50 mg/min","source":"Paeds Protocol 5th Ed (2025) Ch.47","category":"neuro","dosePerKg":20,"maxDose":1000,"maxNote":"Max 1 g"},{"id":"kp_levetiracetam","group":"paeds","name":"Levetiracetam","indication":"Status epilepticus (loading)","type":"perkg","unit":"mg","route":"IV infusion over 10 min","source":"Paeds Protocol 5th Ed (2025) Ch.47","category":"neuro","dosePerKg":40},{"id":"kp_valproate","group":"paeds","name":"Sodium Valproate","indication":"Status epilepticus (loading)","type":"perkg","unit":"mg","route":"IV over 1–5 min (20–50 mg/min)","source":"Paeds Protocol 5th Ed (2025) Ch.47","category":"neuro","dosePerKg":20,"maxDose":1250,"maxNote":"Max 1.25 g"},{"id":"kp_salbutamol_neb","group":"paeds","name":"Salbutamol (Neb)","indication":"Acute asthma","type":"perkg","unit":"mg","route":"Nebulised (5 mg/mL)","source":"Paeds Protocol 5th Ed (2025) Ch. Asthma","category":"respiratory","dosePerKg":0.15,"note":"≤5 yr: 2.5 mg · >5 yr: 5 mg"},{"id":"kp_salbutamol_iv","group":"paeds","name":"Salbutamol (IV bolus)","indication":"Severe asthma","type":"range","unit":"mcg","route":"IV bolus over 10 min, then 1–5 mcg/kg/min","source":"Paeds Protocol 5th Ed (2025) Ch. Asthma","category":"respiratory","doseLow":5,"doseHigh":15},{"id":"kp_terbutaline_neb","group":"paeds","name":"Terbutaline (Neb)","indication":"Acute asthma","type":"range","unit":"mg","route":"Nebulised","source":"Paeds Protocol 5th Ed (2025) Ch. Asthma","category":"respiratory","doseLow":0.2,"doseHigh":0.3,"note":"<20 kg: 2.5 mg · ≥20 kg: 5 mg"},{"id":"kp_terbutaline_sc","group":"paeds","name":"Terbutaline (SC)","indication":"Asthma, no IV access","type":"range","unit":"mcg","route":"Subcutaneous","source":"Paeds Protocol 5th Ed (2025) Ch. Asthma","category":"respiratory","doseLow":5,"doseHigh":10,"maxDose":500,"maxNote":"Max single dose 0.5 mg"},{"id":"kp_mgso4","group":"paeds","name":"Magnesium Sulphate","indication":"Severe asthma","type":"perkg","unit":"mg","route":"IV over 20 min (0.1 mL/kg of 50%)","source":"Paeds Protocol 5th Ed (2025) Ch. Asthma","category":"respiratory","dosePerKg":50},{"id":"kp_prednisolone","group":"paeds","name":"Prednisolone (Oral)","indication":"Acute asthma","type":"range","unit":"mg","route":"Oral daily 3–7 days","source":"Paeds Protocol 5th Ed (2025) Ch. Asthma","category":"respiratory","doseLow":1,"doseHigh":2,"note":"Caps: <2yr 10mg · 2–5yr 20mg · 6–11yr 30–40mg · ≥12yr 40–50mg"},{"id":"kp_hydrocortisone","group":"paeds","name":"Hydrocortisone (IV)","indication":"Acute asthma","type":"range","unit":"mg","route":"IV every 6 hours","source":"Paeds Protocol 5th Ed (2025) Ch. Asthma","category":"respiratory","doseLow":4,"doseHigh":5,"maxDose":100,"maxNote":"Max single dose 100 mg"},{"id":"kp_dexamethasone_oral","group":"paeds","name":"Dexamethasone (Oral)","indication":"Croup / asthma","type":"perkg","unit":"mg","route":"Oral once daily 1–2 days","source":"Paeds Protocol 5th Ed (2025) Ch. Asthma","category":"respiratory","dosePerKg":0.6,"maxDose":16,"maxNote":"Max 16 mg"},{"id":"kp_dexamethasone_im","group":"paeds","name":"Dexamethasone (IM stat)","indication":"Croup / asthma","type":"range","unit":"mg","route":"IM stat dose","source":"Paeds Protocol 5th Ed (2025) Ch. Asthma","category":"respiratory","doseLow":0.3,"doseHigh":0.6,"maxDose":15,"maxNote":"Max 15 mg"},{"id":"kp_cefotaxime_mening","group":"paeds","name":"Cefotaxime","indication":"Meningitis","type":"perkg","unit":"mg","route":"IV 6–8 hourly","source":"Paeds Protocol 5th Ed (2025) Ch. Meningitis","category":"antibiotic","dosePerKg":50},{"id":"kp_ceftriaxone_mening","group":"paeds","name":"Ceftriaxone","indication":"Meningitis (>3 mo)","type":"range","unit":"mg","route":"IV daily, 1–2 divided doses (mg/kg/day)","source":"Paeds Protocol 5th Ed (2025) Ch. Meningitis","category":"antibiotic","doseLow":80,"doseHigh":100,"perTime":"/day","maxDose":4000,"maxNote":"Max 4 g/day"},{"id":"kp_ceftriaxone_sepsis","group":"paeds","name":"Ceftriaxone","indication":"Sepsis (>3 mo)","type":"perkg","unit":"mg","route":"IV","source":"Paeds Protocol 5th Ed (2025) Ch. Sepsis","category":"antibiotic","dosePerKg":50},{"id":"kp_cefotaxime_sepsis","group":"paeds","name":"Cefotaxime","indication":"Sepsis (<3 mo)","type":"perkg","unit":"mg","route":"IV (with C-Penicillin)","source":"Paeds Protocol 5th Ed (2025) Ch. Sepsis","category":"antibiotic","dosePerKg":50},{"id":"kp_dexamethasone_mening","group":"paeds","name":"Dexamethasone","indication":"Meningitis adjuvant","type":"perkg","unit":"mg","route":"IV every 6 hours × 4 days","source":"Paeds Protocol 5th Ed (2025) Ch. Meningitis","category":"neuro","dosePerKg":0.15,"note":"Best given before/with first antibiotic dose"},{"id":"kp_gentamicin","group":"paeds","name":"Gentamicin","indication":"Infective endocarditis","type":"perkg","unit":"mg","route":"IV every 8 hours","source":"Paeds Protocol 5th Ed (2025) Ch. IE","category":"antibiotic","dosePerKg":1},{"id":"kp_cefepime_ie","group":"paeds","name":"Cefepime","indication":"Infective endocarditis","type":"perkg","unit":"mg","route":"IV every 8 hours","source":"Paeds Protocol 5th Ed (2025) Ch. IE","category":"antibiotic","dosePerKg":50,"maxDose":6000,"maxNote":"Max 6 g/day"},{"id":"kp_amoxicillin_gas","group":"paeds","name":"Amoxicillin","indication":"GAS / rheumatic fever","type":"perkg","unit":"mg","route":"Oral TDS × 10 days","source":"Paeds Protocol 5th Ed (2025) Ch. RF","category":"antibiotic","dosePerKg":25,"maxDose":1000,"maxNote":"Max 1000 mg/dose"},{"id":"kp_penicillinv_gas","group":"paeds","name":"Penicillin V","indication":"GAS / rheumatic fever","type":"perkg","unit":"mg","route":"Oral QID × 10 days","source":"Paeds Protocol 5th Ed (2025) Ch. RF","category":"antibiotic","dosePerKg":15,"maxDose":500,"maxNote":"Max 500 mg/dose"},{"id":"kp_erythromycin_gas","group":"paeds","name":"Erythromycin ES","indication":"GAS (penicillin allergy)","type":"perkg","unit":"mg","route":"Oral QID × 10 days","source":"Paeds Protocol 5th Ed (2025) Ch. RF","category":"antibiotic","dosePerKg":10,"maxDose":500,"maxNote":"Max 500 mg/dose"},{"id":"kp_cephalexin_uti","group":"paeds","name":"Cephalexin","indication":"UTI prophylaxis","type":"perkg","unit":"mg","route":"Oral ON","source":"Paeds Protocol 5th Ed (2025) Ch. UTI","category":"antibiotic","dosePerKg":12.5,"maxDose":125,"maxNote":"Max 125 mg ON"},{"id":"kp_trimethoprim_uti","group":"paeds","name":"Trimethoprim","indication":"UTI prophylaxis","type":"perkg","unit":"mg","route":"Oral ON","source":"Paeds Protocol 5th Ed (2025) Ch. UTI","category":"antibiotic","dosePerKg":2,"maxDose":100,"maxNote":"Max 100 mg/dose"},{"id":"kp_nac_paeds","group":"paeds","name":"N-Acetylcysteine","indication":"Paracetamol OD (<20 kg) — loading","type":"perkg","unit":"mg","route":"In 7 mL/kg D5% over 4 hours","source":"Paeds Protocol 5th Ed (2025) Ch. Poisoning","category":"antidote","dosePerKg":200},{"id":"kp_atropine_op","group":"paeds","name":"Atropine","indication":"Organophosphate poisoning","type":"perkg","unit":"mg","route":"IV q5min, double each time until dry","source":"Paeds Protocol 5th Ed (2025) Ch. Poisoning","category":"antidote","dosePerKg":0.02,"note":"Then infusion 0.025 mg/kg/hr once atropinised"},{"id":"kp_nahco3_salicylate","group":"paeds","name":"Sodium Bicarbonate 8.4%","indication":"Salicylate poisoning (bolus)","type":"range","unit":"mmol","route":"Slow IV bolus","source":"Paeds Protocol 5th Ed (2025) Ch. Poisoning","category":"electrolyte","doseLow":1,"doseHigh":2},{"id":"kp_enoxaparin","group":"paeds","name":"Enoxaparin","indication":"MIS-C thromboprophylaxis (<60 kg)","type":"perkg","unit":"mg","route":"SC BD","source":"Paeds Protocol 5th Ed (2025) Ch. COVID","category":"thrombolytic","dosePerKg":0.5,"note":"≥60 kg: fixed 30 mg BD"},{"id":"kp_ivig","group":"paeds","name":"IVIG","indication":"MIS-C / Kawasaki","type":"perkg","unit":"g","route":"IV over 8–12 hours","source":"Paeds Protocol 5th Ed (2025) Ch. COVID","category":"other","dosePerKg":2,"maxDose":100,"maxNote":"Max 100 g/day"},{"id":"kp_captopril","group":"paeds","name":"Captopril","indication":"Heart failure / afterload","type":"perkg","unit":"mg","route":"Oral TDS (starting)","source":"Paeds Protocol 5th Ed (2025) Ch. Cardio","category":"cardiac","dosePerKg":0.1,"maxPerKg":1,"maxNote":"Titrate to max 1 mg/kg/dose TDS"},{"id":"kp_spironolactone","group":"paeds","name":"Spironolactone","indication":"Diuretic","type":"perkg","unit":"mg","route":"Oral BD","source":"Paeds Protocol 5th Ed (2025) Ch. Cardio","category":"cardiac","dosePerKg":1},{"id":"kp_ibuprofen","group":"paeds","name":"Ibuprofen","indication":"JIA / analgesia","type":"range","unit":"mg","route":"Oral 3–4× daily","source":"Paeds Protocol 5th Ed (2025) Ch.111","category":"other","doseLow":5,"doseHigh":10,"maxDose":2400,"maxNote":"Max 2.4 g/day"},{"id":"kp_naproxen","group":"paeds","name":"Naproxen","indication":"JIA","type":"range","unit":"mg","route":"Oral BD","source":"Paeds Protocol 5th Ed (2025) Ch.111","category":"other","doseLow":5,"doseHigh":10,"maxDose":1000,"maxNote":"Max 1 g/day"},{"id":"p_midazolam_sed","group":"paeds","name":"Midazolam (sedation)","indication":"Sedation","type":"range","doseLow":0.1,"doseHigh":0.2,"unit":"mg","route":"IV","maxPerKg":0.5,"maxNote":"Max 0.5 mg/kg","source":"Bintulu ETD Paediatric","category":"sedation"},{"id":"p_ketamine","group":"paeds","name":"Ketamine","indication":"Induction / sedation","type":"range","doseLow":1,"doseHigh":4,"unit":"mg","route":"IV (with Atropine 0.02 mg/kg)","source":"Bintulu ETD Paediatric","note":"Give with Atropine 0.02 mg/kg (min 0.1 mg, max 0.6 mg)","category":"sedation"},{"id":"p_atropine","group":"paeds","name":"Atropine","indication":"With Ketamine","type":"perkg","dosePerKg":0.02,"unit":"mg","route":"IV","minDose":0.1,"maxDose":0.6,"maxNote":"Min 0.1 mg · Max 0.6 mg","source":"Bintulu ETD Paediatric","category":"antidote"},{"id":"p_neb_adr","group":"paeds","name":"Neb Adrenaline","indication":"Croup / stridor","type":"perkg","dosePerKg":0.4,"unit":"ml","route":"Nebulised (Adrenaline 1:1000)","maxDose":5,"maxNote":"Max 5 mg (5 ml of 1:1000)","source":"Bintulu ETD Paediatric","category":"vasopressor"},{"id":"kp_diphenhydramine","group":"paeds","name":"Diphenhydramine (Oral)","indication":"Allergy / itching","type":"range","doseLow":1,"doseHigh":2,"unit":"mg","route":"Oral, TDS or QID","category":"other","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"12.5 mg/5 ml or 14 mg/5 ml","mgPer5ml":12.5,"altMgPer5ml":14}},{"id":"kp_dextromethorphan","group":"paeds","name":"Dextromethorphan","indication":"Dry cough","type":"range","doseLow":0.2,"doseHigh":0.4,"unit":"mg","route":"Oral, TDS or QID","note":"MIMS: not recommended <12 years old","category":"respiratory","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"15 mg/5 ml","mgPer5ml":15}},{"id":"kp_salbutamol_oral","group":"paeds","name":"Salbutamol (Oral Syrup)","indication":"Bronchodilator (oral)","type":"range","doseLow":0.1,"doseHigh":0.15,"unit":"mg","route":"Oral, QID","note":"Distinct from nebulised/IV Salbutamol also in this list","category":"respiratory","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"2 mg/5 ml","mgPer5ml":2}},{"id":"kp_lactulose","group":"paeds","name":"Lactulose","indication":"Constipation (laxative)","type":"perkg","dosePerKg":0.5,"unit":"ml","route":"Oral, BD","category":"other","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"3.335 g/5 ml (667 mg/ml)","mgPer5ml":null,"mlPerMl":1}},{"id":"kp_paracetamol","group":"paeds","name":"Paracetamol","indication":"Fever / analgesia","type":"perkg","dosePerKg":15,"unit":"mg","route":"Oral, QID (Q4H–Q6H)","note":"Do not exceed 4 doses / 75mg/kg per 24h","category":"other","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"120 mg/5 ml or 250 mg/5 ml","mgPer5ml":120,"altMgPer5ml":250}},{"id":"kp_ibuprofen_fever","group":"paeds","name":"Ibuprofen","indication":"Fever (>6 months)","type":"perkg","dosePerKg":10,"unit":"mg","route":"Oral, Q4H–Q8H","category":"other","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"100 mg/5 ml (20 mg/ml)","mgPer5ml":100}},{"id":"kp_desloratadine","group":"paeds","name":"Desloratadine","indication":"Allergy (antihistamine)","type":"perkg","dosePerKg":0.1,"unit":"mg","route":"Oral, OD","category":"other","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"2.5 mg/5 ml (0.5 mg/ml)","mgPer5ml":2.5}},{"id":"kp_chlorpheniramine","group":"paeds","name":"Chlorpheniramine","indication":"Allergy (antihistamine)","type":"perkg","dosePerKg":0.1,"unit":"mg","route":"Oral, TDS or QID","category":"other","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"2 mg/5 ml","mgPer5ml":2}},{"id":"kp_dexchlorpheniramine","group":"paeds","name":"Dexchlorpheniramine","indication":"Allergy (antihistamine)","type":"perkg","dosePerKg":0.05,"unit":"mg","route":"Oral, TDS or QID","category":"other","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"2 mg/5 ml (standard MY strength)","mgPer5ml":2,"note":"Guide lists 1 mg/5 ml, but 2 mg/5 ml is the standard commercial strength registered in Malaysia"}},{"id":"kp_promethazine","group":"paeds","name":"Promethazine","indication":"Allergy (antihistamine)","type":"range","doseLow":0.2,"doseHigh":0.5,"unit":"mg","route":"Oral, TDS","category":"other","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"5 mg/5 ml","mgPer5ml":5}},{"id":"kp_pseudoephedrine","group":"paeds","name":"Pseudoephedrine","indication":"Decongestant","type":"perkg","dosePerKg":1,"unit":"mg","route":"Oral, TDS or QID","note":"MIMS: not recommended <12 years old","category":"other","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"30 mg/5 ml","mgPer5ml":30}},{"id":"kp_phenylephrine_oral","group":"paeds","name":"Phenylephrine (Oral)","indication":"Decongestant","type":"perkg","dosePerKg":0.2,"unit":"mg","route":"Oral, TDS or QID","maxDose":10,"maxNote":"Max 10 mg/dose","note":"MIMS: not recommended <12 years old","category":"other","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"5 mg/5 ml","mgPer5ml":5}},{"id":"kp_bromhexine","group":"paeds","name":"Bromhexine","indication":"Wet cough (mucolytic)","type":"perkg","dosePerKg":0.3,"unit":"mg","route":"Oral","category":"respiratory","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"4 mg/5 ml","mgPer5ml":4}},{"id":"kp_carbocisteine","group":"paeds","name":"Carbocisteine","indication":"Wet cough (mucolytic)","type":"range","doseLow":10,"doseHigh":15,"unit":"mg","route":"Oral, TDS","category":"respiratory","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"100 mg/5 ml (paeds) or 250 mg/5 ml (adult)","mgPer5ml":100,"altMgPer5ml":250}},{"id":"kp_guaifenesin","group":"paeds","name":"Guaifenesin","indication":"Wet cough (expectorant)","type":"range","doseLow":4,"doseHigh":8,"unit":"mg","route":"Oral, Q4H","category":"respiratory","source":"MPS-YPC Quick Guide (2023) — ref. Frank Shann 17th Ed","formulation":{"label":"50 mg/5 ml or 100 mg/5 ml","mgPer5ml":50,"altMgPer5ml":100}}];

// ─── CATEGORY CONFIG ──────────────────────────────────────
const CAT = {
  vasopressor: { label:"Vasopressor",  c:"#dc2626", bg:"#fef2f2" },
  sedation:    { label:"Sedation",     c:"#7c3aed", bg:"#f5f3ff" },
  cardiac:     { label:"Cardiac",      c:"#2563eb", bg:"#eff6ff" },
  respiratory: { label:"Respiratory",  c:"#0d9488", bg:"#f0fdfa" },
  neuro:       { label:"Neuro / ICP",  c:"#ea580c", bg:"#fff7ed" },
  thrombolytic:{ label:"Thrombolytic", c:"#be123c", bg:"#fff1f2" },
  antidote:    { label:"Antidote",     c:"#16a34a", bg:"#f0fdf4" },
  electrolyte: { label:"Electrolyte",  c:"#ca8a04", bg:"#fefce8" },
  antibiotic:  { label:"Antibiotic",   c:"#4f46e5", bg:"#eef2ff" },
  other:       { label:"Other",        c:"#6b7280", bg:"#f9fafb" },
};

// ─── DRUG DATABASE ────────────────────────────────────────
const DRUGS = [
  {
    id:1, name:"Actrapid Insulin Infusion", category:"other",
    tags:["insulin","DKA","hyperglycaemia","glucose","actrapid","diabetes"],
    quickDose:"0.05 – 0.1 U/kg/hr",
    preparation:"Take 50 IU (0.5 ml) of Actrapid 100 IU/ml\nDilute with 49.5 ml Normal Saline → 50 ml total",
    concentration:"1 IU / ml",
    rate:"1 ml/hr = 1 IU/hr",
    dose:["Fixed Rate IV Insulin Infusion: 0.05 – 0.1 U/kg/hr","▸ Aim: BGL drop 2–5 mmol/L per hour","▸ INCREASE if BGL doesn't drop by min 2 mmol/hr","▸ INCREASE if serum ketone doesn't decrease by 0.5 mmol/hr","▸ REDUCE if BGL dropping rapidly > 5 mmol/hr"],
    warnings:[],
    notes:["Use 50 ml syringe pump"],
    ref:"CPG Management of Type 2 DM, KKM 2015",
  },
  {
    id:2, name:"Adrenaline (Adult)", category:"vasopressor",
    tags:["epinephrine","adrenaline","anaphylaxis","shock","vasopressor","cardiac arrest","sepsis"],
    quickDose:"Start 0.1 mcg/kg/min → titrate to 2.0 mcg/kg/min",
    preparation:"Dilute 3 mg (3 ml) Adrenaline 1:1000 in 47 ml Normal Saline → 50 ml",
    concentration:"0.06 mg/ml (60 mcg/ml)",
    rate:"1 ml/hr = 1 mcg/min",
    dose:["Infusion: 1–10 mcg/min","Start at 0.1 mcg/kg/min (e.g. 50 kg → 5 ml/hr)","Range: 0.1–2.0 mcg/kg/min","","Anaphylaxis — IV bolus (1:10,000):","Dilute 1 mg (1 ml) to 10 ml NS → titrate 1 ml up to 0.1 ml/kg","","Anaphylaxis — IM (no IV): 0.01 mg/kg of 1:1000, max 0.5 mg"],
    warnings:["Use single strength in ED, especially via peripheral line","Regularly inspect peripheral line insertion site","Ensure BP cuff NOT on arm with peripheral line"],
    notes:["All drugs diluted with NS EXCEPT Noradrenaline & Amiodarone (D5%)"],
    table:{
      title:"Adrenaline — 3 mg in 50 ml NS (Rate in ml/hr)",
      strength:"0.06 mg/ml",unit:"mcg/kg/min",
      weights:[45,50,55,60,65,70,75,80,85,90,95,100],
      doses:[0.1,0.15,0.2,0.25,0.3,0.35,0.4,0.45,0.5],
      rates:[
        [4.5,5.0,5.5,6.0,6.5,7.0,7.5,8.0,8.5,9.0,9.5,10.0],
        [6.8,7.5,8.3,9.0,9.8,10.5,11.3,12.0,12.8,13.5,14.3,15.0],
        [9.0,10.0,11.0,12.0,13.0,14.0,15.0,16.0,17.0,18.0,19.0,20.0],
        [11.3,12.5,13.8,15.0,16.3,17.5,18.8,20.0,21.3,22.5,23.8,25.0],
        [13.5,15.0,16.5,18.0,19.5,21.0,22.5,24.0,25.5,27.0,28.5,30.0],
        [15.8,17.5,19.3,21.0,22.8,24.5,26.3,28.0,29.8,31.5,33.3,35.0],
        [18.0,20.0,22.0,24.0,26.0,28.0,30.0,32.0,25.5,36.0,28.5,40.0],
        [20.3,22.5,24.8,27.0,27.0,31.5,33.8,36.0,38.3,40.5,42.3,45.0],
        [22.5,25.0,27.5,30.0,32.5,35.0,37.5,40.0,42.5,45.0,45.0,50.0],
      ]
    },
    ref:"HSA Guidelines For Drug Reconstitution 2013",
  },
  {
    id:3, name:"Push Dose Pressor (Adrenaline)", category:"vasopressor",
    tags:["PDP","push dose pressor","adrenaline","epinephrine","extremis","hypotension","bolus pressor"],
    quickDose:"5–20 mcg slow IV push, repeat q1–5 min",
    preparation:"Step 1: 1 ml adrenaline 1 mg/ml + 9 ml NS = 100 mcg/ml\nStep 2: 1 ml from Step 1 + 9 ml NS = 10 mcg/ml (working solution)",
    concentration:"10 mcg/ml (final)",
    rate:"Bolus only — not infusion",
    dose:["Starting: 5–20 mcg (0.5–2.0 ml) slow IV push","Repeat every 1–5 min per EP direction","Titrate up by 10–20 mcg based on response"],
    warnings:["MUST be given by EP or SN with EP present at bedside","Extravasation risk — use CVL or large vein when available","May cause tachycardia — consider phenylephrine if tachyarrhythmia","Temporising measure only — escalate care"],
    notes:["ED use only","Monitor HR and BP every 5 min during administration","Continue monitoring q5min × 3 after administration"],
    ref:"Holden et al, Annals of Emergency Medicine 2017",
  },
  {
    id:4, name:"Adrenaline (Paediatric)", isPaeds:true, category:"vasopressor",
    tags:["epinephrine","adrenaline","paeds","paediatric","shock","vasopressor","children"],
    quickDose:"0.05 – 0.5 mcg/kg/min",
    preparation:"Standard: 0.15 mg/kg in 50 ml D5%\nSmall patients: 0.3 mg/kg in 50 ml D5%",
    concentration:"Weight-based in D5%",
    rate:"Standard: 1–10 ml/hr | Concentrated: 0.5–5 ml/hr",
    dose:["Range: 0.05–0.5 mcg/kg/min","Standard: 0.15 mg/kg in 50 ml D5% → run 1–10 ml/hr","Concentrated (smaller pt): 0.3 mg/kg in 50 ml D5% → run 0.5–5 ml/hr","","Example (10 kg): 10 × 0.15 mg = 1.5 mg → D5% to 50 ml","1 ml/hr = 0.05 mcg/kg/min"],
    warnings:["Use D5% as diluent for paediatric adrenaline infusion"],
    notes:["Document dilution on syringe pump and patient notes","Refer Frank Shann for paediatric drug calculations"],
    ref:"Frank Shann — Paediatric Drug Doses",
  },
  {
    id:5, name:"Alteplase (Stroke Alert)", category:"thrombolytic",
    tags:["alteplase","tPA","thrombolysis","stroke","rt-PA","actilyse","fibrinolytic"],
    quickDose:"0.9 mg/kg (max 90 mg) — 10% bolus + 90% over 60 min",
    preparation:"Dilute 50 mg vial with 50 ml provided Water for Injection → 1 mg/ml",
    concentration:"1 mg/ml",
    rate:"10% as IV bolus, then 90% over 60 minutes",
    dose:["Total dose: 0.9 mg/kg (Max 90 mg)","Give 10% of total dose as IV bolus","Remaining 90% in 50 ml syringe → infuse over 60 minutes","","Example (55 kg): Total = 0.9 × 55 = 49.5 mg","Bolus 10% = ~5 mg (5 ml)","Infusion 90% = 44.5 mg (45 ml) over 60 min"],
    warnings:["DO NOT SHAKE — reconstitute by gentle swirling only","Check absolute contraindications before giving","Monitor closely for bleeding complications"],
    notes:["For stroke alert only — confirm diagnosis first"],
    ref:"ETD HSAJB Protocol",
  },
  {
    id:6, name:"Amiodarone", category:"cardiac",
    tags:["amiodarone","VT","VF","arrhythmia","atrial fibrillation","AF","tachycardia","antiarrhythmic"],
    quickDose:"Loading 5 mg/kg over 20–120 min; Maintenance ≤1.2 g/24hr",
    preparation:"⚠️ INCOMPATIBLE WITH NS — USE D5% ONLY\nLoading: 300 mg (2 amp) in 100 ml D5%\nMaintenance: 900 mg (6 amp) in 500 ml D5%",
    concentration:"Loading: 3 mg/ml | Maintenance: 1.8 mg/ml",
    rate:"Loading: 100 ml/hr (300 mg over 1 hr)\nMaintenance: 22 ml/hr over 23 hours",
    dose:["Loading: 5 mg/kg — dilute 300 mg in 100 ml D5%, run over 1 hour (2 syringes @ 100 ml/hr)","Maintenance: 900 mg in 500 ml D5% @ 22 ml/hr over 23 hours","Max maintenance: 1.2 g in 24 hours","","Alternative (ICU Sungai Buloh):","600 mg in 50 ml D5% → run 12.5 ml/hr × 2 hr, then 3 ml/hr"],
    warnings:["INCOMPATIBLE WITH NORMAL SALINE — MUST USE D5%","Use microchamber or infusion pump"],
    notes:[],
    ref:"ETD HSAJB Protocol",
  },
  {
    id:7, name:"Aminophylline", category:"respiratory",
    tags:["aminophylline","theophylline","asthma","bronchospasm","COPD","neulin","xanthine"],
    quickDose:"Loading 5 mg/kg over 20–30 min; then 0.5 mg/kg/hr",
    preparation:"Loading: 250–500 mg in 100 ml NS\nMaintenance: 250 mg diluted to 50 ml NS (1 ml = 5 mg)",
    concentration:"Maintenance: 5 mg/ml",
    rate:"1 ml/hr = 5 mg/hr",
    dose:["Loading: 5 mg/kg in 100 ml NS over 20–30 min","⚠️ SKIP loading if patient already on oral theophylline/Neulin","","Maintenance rates:","Non-smoker: 0.5 mg/kg/hr","Smoker:      0.8 mg/kg/hr","Elderly:     0.3 mg/kg/hr","","Example (70 kg, non-smoker): 0.5 × 70 = 35 mg/hr → 7 ml/hr (usual 6–7 ml/hr)"],
    warnings:["DO NOT give loading dose to patients already on oral theophylline/Neulin"],
    notes:[],
    ref:"HSA Guidelines For Drug Reconstitution 2013",
  },
  {
    id:8, name:"Atropine (Organophosphate)", category:"antidote",
    tags:["atropine","organophosphate","OP poisoning","cholinergic","nerve agent","pesticide","insecticide"],
    quickDose:"IV bolus 0.6–3 mg q5min, doubling each dose until atropinised",
    preparation:"Sarawak (preferred): 4 mg (4 amp) + 50 ml NS\nTan Tock Seng: ½ BW mg in 50 ml NS",
    concentration:"Sarawak: 0.08 mg/ml | TTS: weight-based",
    rate:"Sarawak: 0.25–1 ml/kg/hr (50 kg → 12.5–50 ml/hr)",
    dose:["IV Bolus: 0.6–3 mg q5min, doubling last dose each time","Target atropinisation: SBP >80 | HR >80 | Clear lungs | Dry axillae","","Infusion: 10–20% of total atropinising dose per hour","Continue ≥ 48 hours, then taper over days","","Sarawak: 4 mg in 50 ml NS → 0.02–0.08 mg/kg/hr (0.25–1 ml/kg/hr)","  50 kg patient: run 12.5–50 ml/hr","","Tan Tock Seng: ½ BW (mg) in 50 ml NS → 20–80 mcg/kg/hr (2–8 ml/hr)"],
    warnings:["If cholinergic toxicity recurs: restart boluses until atropinised, increase infusion by 20%/hr","If atropine toxic (tachy, absent BS, hyperthermia, delirium, urinary retention): STOP 30 min, restart 20% lower"],
    notes:["Signs of atropinisation — DR Mercedes Benz Hitam:","Dry as bone | Red as beet | Mad as Hatter | Blind as Bat | Hot as Hare"],
    ref:"Eddleston et al, Br J Clin Pharmacol 2015; Sarawak Handbook",
  },
  {
    id:9, name:"Calcium Gluconate 10%", category:"electrolyte",
    tags:["calcium","calcium gluconate","hypocalcaemia","hyperkalaemia","low calcium","cocktail"],
    quickDose:"10–30 ml slow IV bolus over 10 min",
    preparation:"10% solution — ready to use",
    concentration:"10% (100 mg/ml)",
    rate:"Slow bolus over 10 minutes",
    dose:["Hypocalcaemia: 10–30 ml of 10% IV over 10 minutes","Hyperkalaemia (Cocktail): 10 ml IV over 2–5 minutes (FIRST agent)","Effect visible within minutes, lasts 30–60 min","Can repeat once or twice — titrate to ECG changes"],
    warnings:["Cardiac monitoring required during administration","AVOID in hyperkalaemia secondary to digoxin toxicity"],
    notes:[],
    ref:"Lawrence S, Weisberg. Critical Care Med 2008",
  },
  {
    id:10, name:"Cocktail Regime (Hyperkalaemia)", category:"electrolyte",
    tags:["hyperkalaemia","high potassium","cocktail","DKA","renal failure","electrolyte emergency"],
    quickDose:"Ca Gluconate → Dextrose → Insulin → ± NaHCO3",
    preparation:"Sequential multi-drug — see steps",
    concentration:"—",
    rate:"Per step",
    dose:["Step 1 ⭐ FIRST — IV 10 ml 10% Calcium Gluconate over 2–5 min","Step 2 — IV 50 ml Dextrose 50% (skip if hyperglycaemic / DKA)","Step 3 — IV Insulin 10 IU bolus","Step 4 — IV NaHCO3 (consult EP — only if SEVERE metabolic acidosis)","Step 5 — Oral Kalimate every 6 hours (effect takes 1–2 hours)","Step 6 — Consider renal replacement therapy (dialysis)"],
    warnings:["Calcium gluconate MUST be the FIRST drug — never skip or delay","AVOID calcium gluconate in hyperkalaemia due to digoxin toxicity","NaHCO3 only on EP consultation","Monitor ECG continuously"],
    notes:[],
    ref:"Lawrence S, Weisberg. Management of Severe Hyperkalemia. Critical Care Med 2008",
  },
  {
    id:11, name:"Digoxin", category:"cardiac",
    tags:["digoxin","digitalin","AF","atrial fibrillation","heart failure","rate control","glycoside"],
    quickDose:"AF loading: 0.25 mg IV q2h up to 1.5 mg",
    preparation:"0.5 mg in 10 ml NS",
    concentration:"0.05 mg/ml",
    rate:"Slow bolus over 10–20 minutes",
    dose:["AF loading: 0.25 mg IV every 2 hours up to 1.5 mg","Maintenance: 0.125–0.375 mg IV or oral daily","","AF + Heart Failure (rapid digitalisation):","Loading: 8–12 mcg/kg IV","Give ½ as first dose, then ¼ dose q6–8 hrs × 2","","Example (50 kg): 10 mcg/kg = 500 mcg (0.5 mg)","First dose: 0.25 mg → then 0.125 mg every 6 hours"],
    warnings:["Special caution in hypokalaemia — risk of digitalis toxicity"],
    notes:[],
    ref:"ACC/AHA/ESC Guidelines; HSA Drug Reconstitution Guidelines 2013",
  },
  {
    id:12, name:"Dobutamine", category:"vasopressor",
    tags:["dobutamine","inotrope","cardiogenic shock","cardiac failure","heart failure","positive inotrope"],
    quickDose:"5 – 20 mcg/kg/min",
    preparation:"Method 1 (fixed): 250 mg (1 vial 20 ml) + 30 ml NS = 50 ml\nMethod 2 (weight): 3 × BW mg + NS = 50 ml",
    concentration:"Method 1: 5 mg/ml | Method 2: weight-based",
    rate:"Method 1: 1 ml/hr = 1.2 mcg/kg/min (70 kg)\nMethod 2: 1 ml/hr = 1 mcg/kg/min",
    dose:["Range: 5–20 mcg/kg/min","","Method 1 (fixed, 250 mg/50 ml):","1 ml/hr → 83.3 mcg/min (for 70 kg = 1.2 mcg/kg/min)","","Method 2 (weight-based, 3 × BW mg/50 ml):","1 ml/hr = 1 mcg/kg/min"],
    warnings:["Syringe pump ONLY — NO bolus doses","Single strength preferred in ED"],
    notes:["Document rate and dilution on syringe pump and patient notes"],
    table:{
      title:"Dobutamine — 250 mg in 50 ml NS (Rate in ml/hr)",
      strength:"5 mg/ml",unit:"mcg/kg/min",
      weights:[45,50,55,60,65,70,75,80,85,90,95,100],
      doses:[5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
      rates:[
        [2.7,3.0,3.3,3.6,3.9,4.2,4.5,4.8,5.1,5.4,5.7,6.0],
        [3.2,3.6,4.0,4.3,4.7,5.0,5.4,5.8,6.1,6.5,6.8,7.2],
        [3.8,4.2,4.6,5.0,5.5,5.9,6.3,6.7,7.1,7.6,8.0,8.4],
        [4.3,4.8,5.3,5.8,6.2,6.7,7.2,7.7,8.2,8.6,9.1,9.6],
        [4.9,5.4,5.9,6.5,7.0,7.6,8.1,8.6,9.2,9.7,10.3,10.8],
        [5.4,6.0,6.6,7.2,7.8,8.4,9.0,9.6,10.2,10.8,11.4,12.0],
        [5.9,6.6,7.3,7.9,8.6,9.2,9.9,10.6,11.2,11.9,12.5,13.2],
        [6.5,7.2,7.9,8.6,9.4,10.1,10.8,11.5,12.2,13.0,13.7,14.4],
        [7.0,7.8,8.6,9.4,10.1,10.9,11.7,12.5,13.3,14.0,14.8,15.6],
        [7.6,8.4,9.2,10.1,10.9,11.8,12.6,13.4,14.3,15.1,16.0,16.8],
        [8.1,9.0,9.9,10.8,11.7,12.6,13.5,14.4,15.3,16.2,17.1,18.0],
        [8.6,9.6,10.6,11.5,12.5,13.4,14.4,15.4,16.3,17.3,18.2,19.2],
        [9.2,10.2,11.2,12.2,13.3,14.3,15.3,16.3,17.3,18.4,19.4,20.4],
        [9.7,10.8,11.9,13.0,14.0,15.1,16.2,17.3,18.4,19.4,20.5,21.6],
        [10.3,11.4,12.5,13.7,14.8,16.0,17.1,18.2,19.4,20.5,21.7,22.8],
        [10.8,12.0,13.2,14.4,15.6,16.8,18.0,19.2,20.4,21.6,22.8,24.0],
      ]
    },
    ref:"ETD HSAJB Protocol",
  },
  {
    id:13, name:"Dopamine", category:"vasopressor",
    tags:["dopamine","vasopressor","inotrope","shock","hypotension","sepsis","vasopressin"],
    quickDose:"5 – 20 mcg/kg/min",
    preparation:"Single: 200 mg (1 amp 5 ml) + 45 ml NS = 50 ml\nDouble: 400 mg (2 amp) + 40 ml NS = 50 ml",
    concentration:"Single: 4 mg/ml | Double: 8 mg/ml",
    rate:"Single: 1 ml/hr ≈ 1 mcg/kg/min (70 kg)\nDouble: use half the rate",
    dose:["Range: 5–20 mcg/kg/min","","Method 1 (fixed, single strength):","200 mg in 50 ml NS → 1 ml/hr = ~1 mcg/kg/min (70 kg)","","Method 2 (weight-based): 3 × BW mg in 50 ml NS","1 ml/hr = 1 mcg/kg/min"],
    warnings:["Syringe pump ONLY — NO bolus doses","Single strength preferred in ED"],
    notes:["Document rate and strength on syringe pump and patient notes"],
    tables:[
      {
        label:"Single (200mg/50ml)",
        title:"Dopamine — Single Strength 200 mg/50 ml NS (Rate in ml/hr)",
        strength:"4 mg/ml",unit:"mcg/kg/min",
        weights:[45,50,55,60,65,70,75,80,85,90,95,100],
        doses:[5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
        rates:[
          [3.4,3.8,4.1,4.5,4.9,5.3,5.6,6.0,6.4,6.8,7.1,7.5],
          [4.1,4.5,5.0,5.4,5.9,6.3,6.8,7.2,7.7,8.1,8.6,9.0],
          [4.7,5.3,5.8,6.3,6.8,7.4,7.9,8.4,8.9,9.5,10.0,10.5],
          [5.4,6.0,6.6,7.2,7.8,8.4,9.0,9.6,10.2,10.8,11.4,12.0],
          [6.1,6.8,7.4,8.1,8.8,9.5,10.1,10.8,11.5,12.2,12.8,13.5],
          [6.8,7.5,8.3,9.0,9.8,10.5,11.3,12.0,12.8,13.5,14.3,15.0],
          [7.4,8.3,9.0,9.9,10.7,11.6,12.4,13.2,14.0,14.9,15.7,16.5],
          [8.1,9.0,9.9,10.8,11.7,12.6,13.5,14.4,15.3,16.2,17.1,18.0],
          [8.8,9.8,10.7,11.7,12.7,13.7,14.6,15.6,16.6,17.6,18.5,19.5],
          [9.5,10.5,11.6,12.6,13.7,14.7,15.8,16.8,17.9,18.9,20.0,21.0],
          [10.1,11.3,12.4,13.5,14.6,15.8,16.9,18.0,19.1,20.3,21.4,22.5],
          [10.8,12.0,13.2,14.4,15.6,16.8,18.0,19.2,20.4,21.6,22.8,24.0],
          [11.5,12.8,14.0,15.3,16.6,17.9,19.1,20.4,21.7,23.0,24.2,25.5],
          [12.2,13.5,14.8,16.2,17.6,18.9,20.3,21.6,23.0,24.3,25.7,27.0],
          [12.8,14.3,15.7,17.1,18.5,20.0,21.4,22.8,24.2,25.7,27.1,28.5],
          [13.5,15.0,16.5,18.0,19.5,21.0,22.5,24.0,25.5,27.0,28.5,30.0],
        ]
      },
      {
        label:"Double (400mg/50ml)",
        title:"Dopamine — Double Strength 400 mg/50 ml NS (Rate in ml/hr)",
        strength:"8 mg/ml",unit:"mcg/kg/min",
        weights:[45,50,55,60,65,70,75,80,85,90,95,100],
        doses:[5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
        rates:[
          [1.7,1.9,2.1,2.3,2.4,2.6,2.8,3.0,3.2,3.4,3.6,3.8],
          [2.0,2.3,2.5,2.7,2.9,3.2,3.4,3.6,3.8,4.1,4.3,4.5],
          [2.4,2.6,2.9,3.2,3.4,3.7,3.9,4.2,4.5,4.7,5.0,5.3],
          [2.7,3.0,3.3,3.6,3.9,4.2,4.5,4.8,5.1,5.4,5.7,6.0],
          [3.0,3.4,3.7,4.1,4.4,4.7,5.1,5.4,5.7,6.1,6.4,6.8],
          [3.4,3.8,4.1,4.5,4.9,5.3,5.6,6.0,6.4,6.8,7.1,7.5],
          [3.7,4.1,4.5,5.0,5.4,5.8,6.2,6.6,7.0,7.4,7.8,8.3],
          [4.1,4.5,5.0,5.4,5.9,6.3,6.8,7.2,7.7,8.1,8.6,9.0],
          [4.4,4.9,5.4,5.9,6.3,6.8,7.3,7.8,8.3,8.8,9.3,9.8],
          [4.7,5.3,5.8,6.3,6.8,7.4,7.9,8.4,8.9,9.5,10.0,10.5],
          [5.1,5.6,6.2,6.8,7.3,7.9,8.4,9.0,9.6,10.1,10.7,11.3],
          [5.4,6.0,6.6,7.2,7.8,8.4,9.0,9.6,10.2,10.8,11.4,12.0],
          [5.7,6.4,7.0,7.7,8.3,8.9,9.6,10.2,10.8,11.5,12.1,12.8],
          [6.1,6.8,7.4,8.1,8.8,9.5,10.1,10.8,11.5,12.2,12.8,13.5],
          [6.4,7.1,7.8,8.6,9.3,10.0,10.7,11.4,12.1,12.8,13.5,14.3],
          [6.8,7.5,8.3,9.0,9.8,10.5,11.3,12.0,12.8,13.5,14.3,15.0],
        ]
      }
    ],
    ref:"ETD HSAJB Protocol",
  },
  {
    id:14, name:"Dopamine / Dobutamine (Paediatric)", isPaeds:true, category:"vasopressor",
    tags:["dopamine","dobutamine","paeds","paediatric","inotrope","vasopressor","shock","children"],
    quickDose:"5 – 20 mcg/kg/min",
    preparation:"< 30 kg: 15 mg/kg in 50 ml Normal Saline\n≥ 30 kg: 6 mg/kg in 100 ml Normal Saline",
    concentration:"Weight-based",
    rate:"< 30 kg: 1–4 ml/hr | ≥ 30 kg: 5–20 ml/hr",
    dose:["Range: 5–20 mcg/kg/min","","< 30 kg: 15 mg/kg in 50 ml NS → run 1–4 ml/hr","≥ 30 kg: 6 mg/kg in 100 ml NS → run 5–20 ml/hr"],
    warnings:[],
    notes:["Refer Frank Shann for paediatric drug dose calculations"],
    ref:"Frank Shann — Paediatric Drug Doses",
  },
  {
    id:15, name:"Esmolol", category:"cardiac",
    tags:["esmolol","SVT","supraventricular tachycardia","beta blocker","rate control","tachycardia"],
    quickDose:"Loading 500 mcg/kg/min × 1 min, then 50 mcg/kg/min × 4 min",
    preparation:"100 mg/10 ml (10 mg/ml) — undiluted for loading",
    concentration:"10 mg/ml",
    rate:"Loading: 500 mcg/kg/min × 1 min\nMaintenance: 50 mcg/kg/min × 4 min",
    dose:["Loading: 500 mcg/kg/min over 1 min (undiluted)","Maintenance: 50 mcg/kg/min over 4 min","","Example (60 kg):","Loading: 30 mg (3 ml) undiluted over 1 min","Maintenance: 12 mg → dilute 1.2 ml to 10 ml NS → 2.5 ml/min × 4 min","","Titrate up by 50 mcg/kg/min every 4 min (max 200 mcg/kg/min)","Max dose: 200 mcg/kg/min for 24–48 hours"],
    warnings:["Special approval required — non-KKM indication for SVT","Do not titrate more frequently than every 4 minutes"],
    notes:[],
    ref:"Dilution Protocol, JKN Selangor 2017",
  },
  {
    id:16, name:"Fentanyl Infusion", category:"sedation",
    tags:["fentanyl","analgesia","sedation","opioid","pain","analgesic","narcotic"],
    quickDose:"0.5 – 1.5 mcg/kg/hr",
    preparation:"200 mcg (2 ampoules) + NS to 20 ml",
    concentration:"10 mcg/ml",
    rate:"Dose 0.5–1.5 mcg/kg/hr",
    dose:["0.5–1.5 mcg/kg/hr","Example (60 kg): start at 3 ml/hr (30 mcg/hr)","Titrate to desired effect and BP"],
    warnings:[],
    notes:["200 mcg (2 amp) + NS to 20 ml → 10 mcg/ml"],
    ref:"Introductory Anaesthesia Handbook, HSAJB 3rd Edition",
  },
  {
    id:17, name:"Frusemide Infusion", category:"other",
    tags:["frusemide","furosemide","diuretic","oedema","fluid overload","heart failure","pulmonary oedema"],
    quickDose:"Bolus 20–40 mg; Infusion 10–40 mg/hr",
    preparation:"Bolus: undiluted\nInfusion: 200 mg (10 amp) undiluted in 20 ml syringe",
    concentration:"Infusion: 10 mg/ml",
    rate:"1 ml/hr = 10 mg/hr",
    dose:["IV Bolus: 20–40 mg (max 160 mg) slow IV over 5–10 min","Infusion: 10–40 mg/hr (1–4 ml/hr)","","Aminolasix (alternative, ICU Sungai Buloh):","120 mg frusemide + 150 mg aminophylline in 50 ml NS","Run 10 ml/hr × 1 hour, then 2 ml/hr"],
    warnings:["Requires single dedicated line (preferably CVL) — high crystallisation risk","Adult max rate: 4 mg/min (ototoxicity risk if exceeded)","Children max rate: 0.5 mg/kg/min"],
    notes:["Aminophylline potentiates frusemide renal effect"],
    ref:"Lexicomp, Wolter Kluwer Clinical Drug Information",
  },
  {
    id:18, name:"GTN (Glyceryl Trinitrate)", category:"cardiac",
    tags:["GTN","glyceryl trinitrate","nitroglycerin","angina","ACS","NSTEMI","heart failure","nitrate"],
    quickDose:"Start 5 mcg/min (3 ml/hr), titrate; max 200 mcg/min",
    preparation:"Method 1 LOW (preferred): 5 mg (1 ml) in 50 ml NS\nMethod 2 HIGH: 20 mg (4 ml) in 50 ml NS",
    concentration:"Method 1: 100 mcg/ml | Method 2: 400 mcg/ml (max)",
    rate:"Method 1: 3 ml/hr = 5 mcg/min\nMethod 2: 1.5 ml/hr ≈ 10 mcg/min",
    dose:["Method 1 — LOW concentration (PREFERRED):","5 mg in 50 ml NS (100 mcg/ml)","Start: 3 ml/hr (5 mcg/min)","Increase 5 mcg/min q3–5 min up to 20 mcg/min (12 ml/hr)","If no response: increase 10–20 mcg/min q3–5 min","Max: 200 mcg/min (120 ml/hr)","","Method 2 — HIGH concentration:","20 mg in 50 ml NS (400 mcg/ml)","Start: 0.75 ml/hr (5 mcg/min); Max: 30 ml/hr (200 mcg/min)"],
    warnings:["Max concentration: 400 mcg/ml — higher concentrations adsorb to IV tubing","Monitor BP every 5 minutes"],
    notes:[],
    ref:"Lexicomp, Wolter Kluwer Clinical Drug Information",
  },
  {
    id:19, name:"Heparin (UFH) Infusion", category:"thrombolytic",
    tags:["heparin","UFH","DVT","PE","pulmonary embolism","anticoagulant","VTE","thrombosis"],
    quickDose:"Bolus 80 IU/kg → 18 IU/kg/hr infusion",
    preparation:"2 ml (10,000 IU) Heparin 5000 IU/ml + 10 ml NS in 20 ml syringe\n→ 1 ml = 1,000 IU",
    concentration:"1,000 IU/ml",
    rate:"Weight-based (18 IU/kg/hr)",
    dose:["⚠️ UFH no longer standard for DVT/PE — use LMWH instead","","Bolus: 80 IU/kg IV","Infusion: 18 IU/kg/hr","","Preparation: Heparin 5,000 IU/ml (BLUE label)","2 ml (10,000 IU) + 10 ml NS → 1 ml = 1,000 IU","Post-Metalyse: run at 1 ml/hr"],
    warnings:["UFH no longer standard for DVT/PE — LMWH preferred"],
    notes:[],
    ref:"ETD HSAJB Protocol",
  },
  {
    id:20, name:"Human Albumin 4% (Dengue Shock)", category:"other",
    tags:["albumin","dengue","dengue shock","DSS","fluid resuscitation","dengue shock syndrome"],
    quickDose:"10–20 ml/kg over 1 hour",
    preparation:"100 ml Human Albumin 20% + 400 ml NS 0.9% → 500 ml of 4% albumin",
    concentration:"4% (diluted)",
    rate:"10–20 ml/kg over 1 hour",
    dose:["Infusion rate: 10–20 ml/kg over 1 hour","Indication: Dengue Shock Syndrome (DSS)"],
    warnings:[],
    notes:[],
    ref:"Malaysia CPG Management of Dengue Infection in Adults (3rd Ed) 2015",
  },
  {
    id:21, name:"Hydralazine", category:"other",
    tags:["hydralazine","pre-eclampsia","eclampsia","hypertension","pregnancy","gestational hypertension"],
    quickDose:"Bolus 5–10 mg; Infusion start 5 ml/hr (5 mg/hr)",
    preparation:"Method 1: 20 mg + NS to 20 ml (1 mg/ml)\nMethod 2: 50 mg in 50 ml NS (1 mg/ml)\n⚠️ DILUTE IN NS — NOT D5% (instability)",
    concentration:"1 mg/ml",
    rate:"Method 2: 1 ml/hr = 1 mg/hr",
    dose:["Bolus: 5–10 mg initially, then 5–20 mg every 20–30 min as needed","","Infusion (Method 2): 50 mg in 50 ml NS","Start at 5 ml/hr, increase 1 ml/hr every 15–20 min","Max: 10 ml/hr (10 mg/hr)","Aim diastolic BP 90–100 mmHg"],
    warnings:["Caution with MgSO4 — risk of significant hypotension","Dilute in NS only — D5% causes decreased stability","DO NOT refrigerate — risk of precipitation/crystallisation"],
    notes:[],
    ref:"Lexicomp, Wolter Kluwer Clinical Drug Information",
  },
  {
    id:22, name:"Hypertonic Saline NaCl 3%", category:"neuro",
    tags:["hypertonic saline","NaCl 3%","ICP","intracranial pressure","cerebral oedema","TBI","head injury"],
    quickDose:"3–5 ml/kg over 30–60 min; aim Na 145–155 mmol/L",
    preparation:"NaCl 3% — ready to use",
    concentration:"3% (513 mmol/L Na)",
    rate:"250 ml bolus over 30–60 min (adult)",
    dose:["Dose: 3–5 ml/kg NaCl 3% over 30–60 minutes","Adult: usually 250 ml bolus","Aim serum Na 145–155 mmol/L"],
    warnings:["Preferably via CVL — high osmolarity and tonicity","May be more effective than mannitol for ICP reduction (Brain Trauma Foundation 2016)"],
    notes:[],
    ref:"Brain Trauma Foundation 2016",
  },
  {
    id:23, name:"Ketamine", category:"sedation",
    tags:["ketamine","PSA","procedural sedation","RSI","intubation","analgesia","ketofol","keta-mida","asthma sedation"],
    quickDose:"RSI 1–2 mg/kg | PSA 0.5–1 mg/kg | Analgesia 0.2–0.3 mg/kg",
    preparation:"200 mg / 20 ml vial (10 mg/ml)",
    concentration:"10 mg/ml",
    rate:"Per indication",
    dose:["RSI / Induction: 1–2 mg/kg IV","Analgesia: 0.2–0.3 mg/kg bolus OR 0.3 mg/kg in 100 ml NS over 15 min","PSA: 0.5–1.0 mg/kg, repeat ⅓ dose every 5–10 min","","Ketafol (2 syringes — preferred PSA):","Ketamine 0.3 mg/kg (analgesic) + Propofol 40 mg → 20 mg → 20 mg","","Ketofol (1 syringe): 5 ml ketamine 10 mg/ml + 5 ml propofol 10 mg/ml","Give aliquots 3 ml till effect","","Keta-Mida (post-intubation, asthma):","Ketamine 200 mg/20 ml (undiluted): 0.6–3 mg/kg/hr","Midazolam 30 mg in 30 ml NS: start 1 mcg/kg/min","Target RASS -2 to +1"],
    warnings:["Disadvantages: tachycardia, increased salivation","For asthma, consider Midazolam-Fentanyl (less tachycardia, no salivation increase)"],
    notes:["Use SEPARATE syringes for Keta-Mida"],
    ref:"Medication Reconstitution, Pharmacy Dept HSAJB 2013",
  },
  {
    id:24, name:"Labetalol", category:"cardiac",
    tags:["labetalol","hypertension","hypertensive crisis","beta blocker","stroke","pre-eclampsia","pregnancy hypertension"],
    quickDose:"Bolus 5 mg q5min up to 25 mg; Infusion 0.5–2 mg/min",
    preparation:"Bolus: undiluted 5 mg/ml\nInfusion: 100 mg (4 amp) in 20 ml (5 mg/ml)",
    concentration:"5 mg/ml",
    rate:"Infusion: 0.5–2 mg/min (6–24 ml/hr)",
    dose:["Bolus: 1 ml (5 mg) every 5 min, titrate up to 25 mg (1 amp) max 200 mg","⚠️ DO NOT give full 1 amp stat — titrate up in 5 mg increments","Aim: SBP not lower than 160 mmHg","","Infusion (undiluted): 100 mg in 20 ml → 0.5–2 mg/min (6–24 ml/hr)","OR dilute 200 mg in 200 ml NS/D5% (1 mg/ml) → 30–120 ml/hr","","Pregnancy hypertension: 20 mg/hr, double every 30 min, max 160 mg/hr","Hypertensive bleed: aim MAP reduction 25% within 3–12 hours"],
    warnings:["INCOMPATIBLE with sodium bicarbonate","Patient MUST remain supine/left lateral during and 3 hours after","Do NOT raise to upright within 3 hours — severe postural hypotension risk","Avoid rapid BP drop — risk of cerebral infarction"],
    notes:[],
    ref:"MOH Malaysia, Dilution Guide For High Alert Medications 2011",
  },
  {
    id:25, name:"Lignocaine (Lidocaine)", category:"cardiac",
    tags:["lignocaine","lidocaine","VT","ventricular tachycardia","antiarrhythmic","stable VT"],
    quickDose:"Bolus 1 mg/kg over 3 min, then 4 mg/min",
    preparation:"400 mg in 50 ml D5% (8 mg/ml)\n⚠️ Use IV plastic ampoule ONLY (not IM glass ampoule)",
    concentration:"8 mg/ml",
    rate:"See dosing steps below",
    dose:["Bolus: 0.125 ml/kg (1 mg/kg), max 3 mg/kg over 3 min","For 50 kg: 6.25 ml over 3 min","","Infusion steps:","0.5 ml/kg (4 mg/min) → 30 ml/hr for 30 min","0.25 ml/kg (2 mg/min) → 15 ml/hr for 2 hours","0.125 ml/kg (1 mg/min) → 7.5 ml/hr maintenance"],
    warnings:["Second option for stable VT after amiodarone","Use IV plastic ampoule ONLY — NOT IM glass ampoule"],
    notes:[],
    ref:"ETD HSAJB Cardiology Protocol",
  },
  {
    id:26, name:"Magnesium Sulphate", category:"other",
    tags:["magnesium","MgSO4","eclampsia","pre-eclampsia","asthma","tetanus","torsades","TdP"],
    quickDose:"Pre-eclampsia 4 g loading; Asthma 2 g over 20 min",
    preparation:"2.47 gm / 5 ml per ampoule\nLoading (pre-eclampsia): 4 gm (8 ml) in 20 ml NS\nAsthma: 2 gm (4 ml) in 20 ml NS",
    concentration:"Per indication",
    rate:"Loading (pre-eclampsia): 80 ml/hr (over 15 min)\nMaintenance: 50 ml/hr (1 gm/hr)",
    dose:["1. PRE-ECLAMPSIA / ECLAMPSIA (O&G protocol):","Loading: 4 gm (8 ml) in 20 ml NS → run 80 ml/hr (over 15 min)","Maintenance: 1 gm (2 ml) in 50 ml NS → run 50 ml/hr (1 gm/hr)","Continue till delivery","","2. SEVERE ASTHMA:","2 gm (4 ml) in 20 ml NS → syringe pump over 20 min (60 ml/hr)","","3. TETANUS (autonomic dysfunction):","Loading: 40 mg/kg IV bolus","Infusion: 2 gm/hr (1.5 gm/hr if ≤ 45 kg)","Dilute 4 gm in 20 ml NS → run 10 ml/hr | Aim level 2.0–4.0 mmol/L","","4. TORSADES DE POINTES:","2 gm IV over 2 min, then 1–2 gm/hr infusion"],
    warnings:["Check patellar reflex before and during infusion","Ensure RR > 16 and UO > 25 ml/hr","Caution with hydralazine — significant hypotension risk"],
    notes:[],
    ref:"HSAJB O&G Protocol; Tintinalli 8th Edition",
  },
  {
    id:27, name:"Mannitol (Adult)", category:"neuro",
    tags:["mannitol","ICP","intracranial pressure","cerebral oedema","TBI","brain herniation","raised ICP"],
    quickDose:"1 g/kg over 30–60 min",
    preparation:"Mannitol 20% — ready to use (no dilution needed)",
    concentration:"20% (200 mg/ml)",
    rate:"Over 30–60 minutes; use microchamber or infusion pump",
    dose:["1 g/kg over 30–60 minutes","","Calculation (50 kg):","1 gm/kg × 50 = 50 gm","(100 ml / 20 gm) × 50 = 250 ml Mannitol 20%","Run in 30 minutes","","Rule of 2 shortcut: 200 ml of 20% mannitol over 20 min"],
    warnings:["Use microchamber drip or infusion pump"],
    notes:[],
    ref:"ETD HSAJB Protocol",
  },
  {
    id:28, name:"Mannitol (Paediatric)", isPaeds:true, category:"neuro",
    tags:["mannitol","paeds","ICP","cerebral oedema","TBI","paediatric","brain herniation"],
    quickDose:"0.25–0.5 g/kg over 30–60 min",
    preparation:"Mannitol 20% — ready to use",
    concentration:"20%",
    rate:"Over 30–60 minutes",
    dose:["0.25–0.5 gm/kg over 30–60 minutes","Can repeat once or twice at 4–8 hour intervals","Provided serum osmolality < 310 mOsm/L","","Example (10 kg): 0.5 gm × 10 = 5 gm","(100 ml / 20 gm) × 5 = 25 ml Mannitol 20% over 30 min"],
    warnings:["Prefer Hypertonic Saline (NaCl 3%) in paediatric cerebral oedema","Use microchamber drip or infusion pump"],
    notes:["NaCl 3% alternative: 3–5 ml/kg over 30–60 min"],
    ref:"APLS 5th Edition",
  },
  {
    id:29, name:"Midazolam-Morphine Sedation (Adult)", category:"sedation",
    tags:["midazolam","morphine","sedation","analgesia","intubated","ventilated","post-intubation"],
    quickDose:"Start 3 ml/hr — 1 ml/hr = 1 mg/hr of each",
    preparation:"Morphine 30 mg (3 ml) + Midazolam 30 mg (6 ml) + NS to 30 ml in 50 ml syringe",
    concentration:"1 mg/ml of each drug",
    rate:"Start 3 ml/hr; titrate to effect",
    dose:["1 ml/hr = 1 mg/hr Midazolam AND 1 mg/hr Morphine","Starting infusion dose: 3 ml/hr","Titrate to desired effect","Bolus 3–5 ml for faster effect, then continue infusion"],
    warnings:[],
    notes:[],
    ref:"ETD HSAJB Protocol",
  },
  {
    id:30, name:"Midazolam-Morphine Sedation (Paediatric)", isPaeds:true, category:"sedation",
    tags:["midazolam","morphine","sedation","paeds","paediatric","ventilated","children"],
    quickDose:"Midazolam 1–4 mcg/kg/min; Morphine 20–80 mcg/kg/hr",
    preparation:"Midazolam: 3 mg/kg in 50 ml D5%\nMorphine: 1 mg/kg in 50 ml D5%",
    concentration:"Midazolam: 3 mg/kg/50 ml | Morphine: 1 mg/kg/50 ml",
    rate:"Midazolam: 1–4 ml/hr | Morphine: 1–4 ml/hr",
    dose:["Midazolam: 3 mg/kg in 50 ml D5%","1 ml/hr = 1 mcg/kg/min → run 1–4 ml/hr","Double conc if fluid restricted: 6 mg/kg in 50 ml → 1–2 ml/hr","","Morphine: 1 mg/kg in 50 ml D5%","Children: 20–80 mcg/kg/hr (1 ml/hr = 20 mcg/kg/hr) → 1–4 ml/hr","Ventilated neonate: 10–30 mcg/kg/hr → 0.5–1.5 ml/hr","","Combined (fluid restricted):","Midazolam 6 mg/kg + Morphine 1 mg/kg in 50 ml D5% → 1 ml/hr"],
    warnings:["Avoid mixing in same syringe if possible — use separate syringes"],
    notes:["Reference: Drug Doses Frank Shann 17th edition 2017"],
    ref:"Frank Shann 17th edition 2017",
  },
  {
    id:31, name:"Midazolam-Fentanyl Sedation", category:"sedation",
    tags:["midazolam","fentanyl","sedation","asthma","intubated","post-intubation","status asthmaticus"],
    quickDose:"Start 3 ml/hr — 1 ml/hr = 1 mg Midazolam + 10 mcg Fentanyl",
    preparation:"Fentanyl 300 mcg (3 amp) + Midazolam 30 mg + NS to 30 ml in 50 ml syringe",
    concentration:"1 mg/ml Midazolam + 10 mcg/ml Fentanyl",
    rate:"Start 3 ml/hr; titrate to effect",
    dose:["1 ml/hr = 1 mg/hr Midazolam AND 10 mcg/hr Fentanyl","Starting dose: 3 ml/hr","Titrate to desired effect","Bolus: 3–5 ml for faster effect, then continue infusion"],
    warnings:[],
    notes:["PREFERRED for post-intubation in status asthmaticus","Advantages: less tachycardia, no increased salivation vs Keta-Mida"],
    ref:"ETD HSAJB Protocol",
  },
  {
    id:32, name:"N-Acetylcysteine (NAC)", category:"antidote",
    tags:["NAC","paracetamol","PCM overdose","acetylcysteine","liver failure","hepatotoxicity","dengue","burn"],
    quickDose:"Phase 1: 150 mg/kg over 15–60 min → Phase 2 → Phase 3",
    preparation:"2 gm / 10 ml per ampoule (1 ml = 200 mg)",
    concentration:"200 mg/ml",
    rate:"Phase 1: over 15–60 min; Phase 2: over 4 hrs; Phase 3: over 16 hrs",
    dose:["1. PCM OVERDOSE:","Phase 1: 150 mg/kg (max 15g) in 200 ml D5% over 15–60 min","Phase 2: 50 mg/kg (max 5g) in 500 ml D5% over 4 hours","Phase 3: 100 mg/kg (max 10g) in 1L D5% over 16 hours","Example (70 kg): Phase 1 = 10,500 mg ≈ 5 amp in 200 ml D5%","","2. NON-PCM ALF (severe dengue, etc):","150 mg/kg in 200 ml over 1 hour","50 mg/kg in 50 ml over 4 hours","50 mg/kg in 50 ml over 8 hours × 6 cycles (48 hours total)","","3. BURN INHALATION INJURY (Nebulised):","3 ml NAC (600 mg) + 5000 IU Heparin (1 ml blue label)","Nebulised every 4 hours for 7 days"],
    warnings:[],
    notes:["Use IV NAC undiluted for nebulisation"],
    ref:"Lexicomp; ICU Protocol HSAJB (HKL Protocol)",
  },
  {
    id:33, name:"Naloxone (Opioid Overdose)", category:"antidote",
    tags:["naloxone","opioid","overdose","reversal","narcotic","opiate","heroin","morphine reversal"],
    quickDose:"0.4–2 mg IV, repeat q2–3 min; max 6 mg",
    preparation:"0.4 mg/ml — ready to use",
    concentration:"0.4 mg/ml",
    rate:"Bolus; infusion if needed",
    dose:["IV Bolus: 0.4–2.0 mg","Repeat every 2–3 minutes","Max total: 6 mg","","Infusion: 0.3 mg/kg in 30 ml → run at 1 ml/hr = 0.01 mg/kg/hr"],
    warnings:["Watch for re-narcotisation — naloxone half-life shorter than most opioids"],
    notes:[],
    ref:"Lexicomp; Frank Shann 17th edition 2017",
  },
  {
    id:34, name:"Noradrenaline", category:"vasopressor",
    tags:["noradrenaline","norepinephrine","vasopressor","septic shock","hypotension","vasopressor"],
    quickDose:"0.05 – 0.5 mcg/kg/min",
    preparation:"⚠️ DILUTE WITH D5% ONLY\n4 mg (4 ml) in 46 ml D5% = 50 ml",
    concentration:"0.08 mg/ml (80 mcg/ml)",
    rate:"1 ml/hr ≈ 1.3 mcg/min",
    dose:["Range: 2–20 mcg/min (0.05–0.5 mcg/kg/min)","Titrate to desired BP","","Calculation: 50 ml → 4 mg → 4000 mcg","1 ml → 80 mcg → 1.3 mcg/min","Max infusion rate: 25 ml/hr (65 kg patient)"],
    warnings:["DILUTE WITH D5% ONLY — NS not recommended (lacks oxidation protection)","Single strength preferred in ED"],
    table:{
      title:"Noradrenaline — 4 mg in 50 ml D5% (Rate in ml/hr)",
      strength:"0.08 mg/ml",unit:"mcg/kg/min",
      weights:[45,50,55,60,65,70,75,80,85,90,95,100],
      doses:[0.05,0.1,0.15,0.2,0.25,0.3,0.35,0.4,0.45,0.5],
      rates:[
        [0.8,1.9,2.1,2.3,2.4,2.6,2.8,3.0,3.2,3.4,3.6,3.8],
        [3.3,3.8,4.1,4.5,4.8,5.3,5.6,6.0,6.3,6.8,7.1,7.5],
        [5.1,5.6,6.2,6.8,7.3,7.9,8.4,9.0,9.6,10.1,10.7,11.3],
        [6.7,7.5,8.2,9.0,9.7,10.5,11.2,12.0,12.7,13.5,14.2,15.0],
        [8.4,9.4,10.3,11.3,12.2,13.1,14.1,15.0,15.9,16.9,17.8,18.8],
        [10.1,11.3,12.3,13.5,14.6,15.8,16.8,18.0,19.1,20.3,21.3,22.5],
        [11.8,13.1,14.4,15.8,17.1,18.4,19.7,21.0,22.3,23.6,24.9,26.3],
        [13.5,15.0,16.4,18.0,19.4,21.0,22.4,24.0,25.4,27.0,28.4,30.0],
        [15.2,16.9,18.6,20.3,21.9,23.6,25.3,27.0,28.7,30.4,32.1,33.8],
        [16.8,18.8,20.6,22.5,24.3,26.3,28.1,30.0,31.8,33.8,35.6,37.5],
      ]
    },
    ref:"ETD HSAJB Protocol; Product Leaflet",
  },
  {
    id:35, name:"Omeprazole / Pantoprazole", category:"other",
    tags:["omeprazole","pantoprazole","PPI","GI bleed","upper GI bleeding","UGIT","peptic ulcer"],
    quickDose:"80 mg bolus, then 8 mg/hr for 72 hours",
    preparation:"Bolus: 80 mg (2 vials) in 20 ml solvent/NS\nInfusion: 40 mg (1 vial) + NS to 50 ml",
    concentration:"Infusion: 40 mg/50 ml",
    rate:"8 mg/hr = 10 ml/hr",
    dose:["Indication: Severe upper GI bleeding","","Bolus: 80 mg (2 vials)","Omeprazole: give over 5 min (max 4 ml/min)","Pantoprazole: give over 2–15 min","","Infusion: 40 mg (1 vial) + NS = 50 ml","Run at 10 ml/hr (8 mg/hr) for 72 hours"],
    warnings:[],
    notes:[],
    ref:"Product Leaflet; Lexicomp",
  },
  {
    id:36, name:"Phenobarbitone (Paediatric)", isPaeds:true, category:"neuro",
    tags:["phenobarbitone","phenobarbital","seizure","status epilepticus","paeds","neonate","anticonvulsant"],
    quickDose:"Loading 20 mg/kg over 30 min; max 1 g",
    preparation:"200 mg/ml per vial\nDilute 1 ml in 9 ml NS → 20 mg/ml for IV infusion",
    concentration:"20 mg/ml (after dilution)",
    rate:"Loading over 30 min; max rate 1 mg/kg/min",
    dose:["Loading: 20 mg/kg (max 1 gm) over 30 minutes","Additional 5–10 mg/kg q15–20 min for refractory seizures","Max total: 40 mg/kg","","Maintenance (after 12–24 hrs): 3–5 mg/kg/day every 12 hours"],
    warnings:["Max rate: 30 mg/min (children); 60 mg/min (adults)","Rapid IV → respiratory depression, apnoea, laryngospasm, hypotension","Preferred in < 1 year old"],
    notes:["Maintenance: slow IV bolus over 5 min"],
    ref:"Lexicomp; Frank Shann 16th Ed; Paediatric Protocols for Malaysian Hospitals 3rd Ed",
  },
  {
    id:37, name:"Phenytoin (Dilantin)", category:"neuro",
    tags:["phenytoin","dilantin","seizure","status epilepticus","anticonvulsant","epilepsy"],
    quickDose:"Loading 15–20 mg/kg over 60 min",
    preparation:"250 mg/5 ml\nAdult: in 100 ml NS (max 10 mg/ml)\nPaeds: in 50–100 ml NS",
    concentration:"Max 10 mg/ml",
    rate:"Adult max 50 mg/min; Paeds 1–3 mg/kg/min",
    dose:["Loading (Adult): 15–20 mg/kg (max 1.5 gm) in 100 ml NS over 1 hour","Maintenance (Adult): 100 mg IV/oral q6–8 hours","","Loading (Paeds > 1 yr): 15–20 mg/kg (max 1.5 gm) in 50–100 ml NS over 1 hour","Paeds: max rate 1–3 mg/kg/min — cardiac monitoring required"],
    warnings:["DO NOT dilute in D5% — causes crystallisation","Flush line with NS before and after infusion","Alkaline — causes local venous irritation","Use microchamber or infusion pump"],
    notes:[],
    ref:"Frank Shann; Product Leaflet",
  },
  {
    id:38, name:"Pralidoxime (2-PAM)", category:"antidote",
    tags:["pralidoxime","2-PAM","organophosphate","oximes","cholinergic","nerve agent"],
    quickDose:"1–2 g IV over 15–30 min, then 250–500 mg/hr",
    preparation:"Single dose vial 1 gm\nDilute in 100 ml NS",
    concentration:"10 mg/ml (1 gm in 100 ml)",
    rate:"Loading over 15–30 min; infusion 250–500 mg/hr",
    dose:["Loading (Adult): 1–2 gm in 100 ml NS over 15–30 min","Loading (Children): 20–40 mg/kg over 30–60 min (max 2 gm/dose)","Repeat after 1 hour if muscle weakness persists","Additional doses q10–12 hrs; max 12 gm in 24 hours","","Infusion: 250–500 mg/hr (children: 10–20 mg/kg/hr)","","WHO protocol: 30 mg/kg loading, then 8 mg/kg/hr","Response expected 10–40 min after administration"],
    warnings:["DO NOT give rapid IV — vomiting, aspiration, tachycardia, hypertension risk","Give to ALL symptomatic patients who need atropine"],
    notes:[],
    ref:"Micromedex; Product Leaflet; WHO Protocol",
  },
  {
    id:39, name:"Octaplex (PCC — Warfarin Reversal)", category:"thrombolytic",
    tags:["Octaplex","PCC","prothrombin complex","warfarin reversal","anticoagulant reversal","INR","coagulation","bleeding"],
    quickDose:"22.5–47.5+ IU/kg based on INR",
    preparation:"500 IU/vial + 20 ml Water for Injection\nReconstitute via Mix2Vial system",
    concentration:"25 IU/ml (after reconstitution)",
    rate:"Start 1 ml/min, max 2–3 ml/min",
    dose:["Indication: Bleeding due to over-warfarinisation (requires Haematologist authorisation)","","INR 2.0–2.5   → 22.5–32.5 IU/kg","INR 2.5–3.0   → 32.5–40.0 IU/kg","INR 3.0–3.5   → 40.0–47.5 IU/kg","INR > 3.5     → > 47.5 IU/kg","","Single dose max: 3000 IU (120 ml)"],
    warnings:["Requires Haematologist authorisation","Monitor pulse — if marked increase, slow or stop infusion","No blood must flow into syringe — risk of fibrin clot formation"],
    notes:["Active ingredients: Factor II, VII, IX, X, Protein C, Protein S"],
    ref:"Octaplex Product Leaflet; MOH CPG VTE",
  },
  {
    id:40, name:"Prothrombinex-VF (PCC — Trauma)", category:"thrombolytic",
    tags:["Prothrombinex","PCC","trauma","bleeding","coagulation","INR","warfarin reversal","haemorrhage"],
    quickDose:"25–50 IU/kg based on INR",
    preparation:"500 IU/vial + 20 ml Water for Injection\nReconstitute via Mix2Vial system",
    concentration:"25 IU/ml",
    rate:"~3 ml/min or as tolerated",
    dose:["Indication: Severe bleeding in trauma (off-label)","","INR 1.5–2.5, target complete reversal  → 30 IU/kg","INR 2.6–3.5, target complete reversal  → 35 IU/kg","INR 3.6–10.0, target complete reversal → 50 IU/kg","INR > 10.0, target complete reversal   → 50 IU/kg"],
    warnings:[],
    notes:["Contains: Factor II, IX, X, Antithrombin III, Heparin sodium (porcine origin)"],
    ref:"Prothrombinex-VF Product Leaflet; Oral Anticoagulants in Trauma Guideline 2017",
  },
  {
    id:41, name:"Salbutamol IV (Adult)", category:"respiratory",
    tags:["salbutamol","ventolin","bronchospasm","asthma","COPD","beta agonist","IV salbutamol"],
    quickDose:"Loading 250 mcg over 10 min; then 5–20 mcg/min",
    preparation:"Loading: 0.25 ml in 10 ml NS (slow IV)\nMaintenance: 3 mg + NS to 50 ml",
    concentration:"Loading: 50 mcg/ml | Maintenance: 60 mcg/ml",
    rate:"Maintenance: 1 ml/hr = 1 mcg/min",
    dose:["Loading: 250 mcg slow IV over 10 min","0.25 ml diluted in 10 ml NS → run 60 ml/hr","","Maintenance: 3 mg + NS to 50 ml","1 ml/hr = 1 mcg/min → run 5–20 ml/hr (5–20 mcg/min)","Increase every 15–30 min if needed"],
    warnings:[],
    notes:[],
    ref:"Product Leaflet",
  },
  {
    id:42, name:"Snake Antivenom (Freeze-Dried)", category:"antidote",
    tags:["snake","antivenom","envenomation","snakebite","venom","cobra","viper"],
    quickDose:"IV infusion: start 1–2 ml/min, complete within 1 hour",
    preparation:"Reconstitute with 10 ml WFI (gentle swirl, NEVER shake)\nFurther dilute: 250–500 ml NS/D5% (adult) or 5–10 ml/kg (child)",
    concentration:"Per reconstitution",
    rate:"Start 1–2 ml/min for 10–15 min, increase if no reaction",
    dose:["1. Reconstitute with 10 ml WFI — gentle swirl, NEVER SHAKE","2. Dilute in 250–500 ml NS/D5% (adult) or 5–10 ml/kg (child)","3. Start infusion slow: 1–2 ml/min for 10–15 min","4. Increase rate if no reaction — complete within 1 hour","","Dosage: refer MOH Guideline on Snakebite Management Malaysia 2017"],
    warnings:["PREPARE ADRENALINE before starting: adult 0.5 mg; child 0.01 mg/kg (1:1000)","Antivenom choice ONLY by physician trained in snakebite management","Monitor during AND ≥ 1 hour AFTER completion","Serial vital signs and clinical progression monitoring required"],
    notes:[],
    ref:"MOH Malaysia Guideline Management of Snakebite 2017",
  },
  {
    id:43, name:"Sodium Bicarbonate 8.4%", category:"electrolyte",
    tags:["NaHCO3","sodium bicarbonate","metabolic acidosis","alkaline diuresis","salicylate","rhabdomyolysis"],
    quickDose:"Calculated: BE × BW/10 (Frank Shann) or (24-HCO3) × BW × 0.6 × 1/3",
    preparation:"10 mmol in 10 ml (1 mEq/ml) — ready to use",
    concentration:"1 mEq/ml (8.4%)",
    rate:"Max 10 mEq/min bolus; infusion max 1 mEq/kg/hr",
    dose:["Dose formula: (24 – patient HCO3) × BW × 0.6 × 1/3 = Z ml → give ½ of Z","Alternative: BE × BW/10 (Frank Shann)","","IV Slow Bolus (emergency): undiluted ≤ 10 mEq/min (10 ml/min)","Infants: dilute 1:1 with WFI before giving","","IV Infusion: dilute with D5% to max 0.05 mEq/ml, run over 2 hours","Max infusion rate: 1 mEq/kg/hr","","Alkaline Diuresis (salicylate/rhabdomyolysis):","75 ml NaHCO3 8.4% + 425 ml D5% = NaHCO3 1.26%","Run 1.5–2× maintenance; aim urine pH > 6.5"],
    warnings:[],
    notes:[],
    ref:"LexiComp; Critical Care Pharmacy Handbook 2010",
  },
  {
    id:44, name:"Streptokinase", category:"thrombolytic",
    tags:["streptokinase","STEMI","thrombolysis","PE","pulmonary embolism","fibrinolytic","lytics"],
    quickDose:"STEMI: 1.5 MU over 1 hour",
    preparation:"1.5 MU vial + 5 ml NS/WFI → dilute to 100 ml D5% or NS\nDO NOT SHAKE — prevents foaming",
    concentration:"Per dilution",
    rate:"STEMI: 100 ml/hr (2 × 50 ml syringes at 100 ml/hr)",
    dose:["STEMI: 1.5 MU (1 vial) in 100 ml → run over 1 hour (100 ml/hr)","","Pulmonary Embolism (CCU protocol):","Dilute 1 vial in 500 ml NS → 1 ml = 3,000 IU","Loading: 250,000 IU = 83 ml over 30 min","Maintenance: 100,000 IU/hr = 33 ml/hr over 24 hours"],
    warnings:["DO NOT SHAKE — prevents foaming","Monitor BP every 15 min (every 5 min at start)","Watch for: hypotension, gum bleeding, epistaxis, allergy","Inform EP immediately if complications occur"],
    notes:["Use microchamber or infusion pump"],
    ref:"Product Leaflet; ETD HSAJB Protocol",
  },
  {
    id:45, name:"Tenecteplase (Metalyse)", category:"thrombolytic",
    tags:["tenecteplase","Metalyse","STEMI","thrombolysis","tPA","fibrinolytic","lytics"],
    quickDose:"Single IV bolus over 10 sec — weight-based dose",
    preparation:"Reconstitute with provided pre-filled syringe solvent\nGentle swirl — DO NOT SHAKE",
    concentration:"Per weight (see table below)",
    rate:"Single IV bolus over ~10 seconds",
    dose:["Single IV bolus over 10 seconds — do NOT infuse","","Weight-based dosing:","< 60 kg         → 6 ml (6,000 U / 30 mg)","60 to < 70 kg   → 7 ml (7,000 U / 35 mg)","70 to < 80 kg   → 8 ml (8,000 U / 40 mg)","80 to < 90 kg   → 9 ml (9,000 U / 45 mg)","≥ 90 kg         → 10 ml (10,000 U / 50 mg)"],
    warnings:["DO NOT SHAKE — reconstitute by gentle swirling only","DO NOT administer through a line containing dextrose","Use only clear, particle-free solution","Discard any unused solution"],
    notes:["For STEMI only"],
    ref:"Metalyse Product Leaflet",
  },
  {
    id:46, name:"Tranexamic Acid (TXA)", category:"thrombolytic",
    tags:["tranexamic acid","TXA","trauma","bleeding","haemorrhage","antifibrinolytic","haemostasis"],
    quickDose:"1 g over 10 min, then 1 g over 8 hrs",
    preparation:"Bolus: 1 gm undiluted or in NS\nInfusion: 1 gm in 500 ml NS",
    concentration:"Infusion: 2 mg/ml",
    rate:"Bolus over 10 min; Infusion over 8 hours",
    dose:["Bolus: 1 gm IV over 10 minutes","Infusion: 1 gm in 500 ml NS over 8 hours","","⚠️ Must be given within 3 hours of injury for benefit"],
    warnings:["Do NOT mix with blood transfusion line","Must be given within 3 hours of injury (CRASH-2 trial evidence)"],
    notes:[],
    ref:"CRASH-2 Trial; ETD HSAJB Protocol",
  },
  {
    id:47, name:"Vitamin K", category:"thrombolytic",
    tags:["vitamin K","phytomenadione","warfarin reversal","over-warfarinisation","bleeding","INR elevated"],
    quickDose:"Major bleed: 5 mg IV; Non-major: 1–3 mg IV in 50 ml NS over 30 min",
    preparation:"Dilute in minimum 50 ml NS",
    concentration:"Per dilution",
    rate:"Run at 50 ml/hr (over 30 min); max rate 1 mg/min",
    dose:["Not for patients with any heart valve replacement","","Major bleed (life/limb threatening):","IV Vitamin K 5 mg in ≥50 ml NS over 30 min (rate 0.16 mg/min)","","Non-major bleed:","IV Vitamin K 1–3 mg in ≥50 ml NS over 30 min (0.03–0.1 mg/min)"],
    warnings:["IV route preferred in major bleeding","AVOID IM route — haematoma formation risk","Max infusion rate: 1 mg/min"],
    notes:[],
    ref:"CPG Venous Thromboembolism, KKM 2013; Lexicomp",
  },
  // ─── ANTIBIOTICS ─────────────────────────────────────────
  {
    id:48, name:"Augmentin 1.2g (Co-Amoxiclav)", category:"antibiotic",
    tags:["augmentin","amoxicillin","clavulanate","co-amoxiclav","antibiotic"],
    quickDose:"1.2 g IV q8h",
    preparation:"1.2 g + 20 ml WFI — use within 20 min after reconstitution",
    concentration:"60 mg/ml",
    rate:"IV bolus over 3–5 min",
    dose:["IV 1.2 g q8h | bolus over 3–5 minutes"],
    warnings:["Must use within 20 min after reconstitution"],
    notes:[],ref:"Guide to Antimicrobial Therapy in Adult ICU 2017",
  },
  {
    id:49, name:"Ampicillin 500mg", category:"antibiotic",
    tags:["ampicillin","penicillin","antibiotic","gram positive","gram negative"],
    quickDose:"2 g IV q6h",
    preparation:"500 mg + 10 ml WFI",
    concentration:"50 mg/ml",
    rate:"IV bolus 3–5 min",
    dose:["IV 2 g q6h | bolus over 3–5 minutes"],
    warnings:["Rapid bolus may cause convulsive seizure"],
    notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:50, name:"Unasyn 1.5g (Ampicillin-Sulbactam)", category:"antibiotic",
    tags:["unasyn","ampicillin","sulbactam","antibiotic","beta-lactam"],
    quickDose:"3 g IV q6h (slow)",
    preparation:"1.5 g + 3.2 ml WFI",
    concentration:"Per reconstitution",
    rate:"IV bolus 3–15 min (SLOW)",
    dose:["IV 3 g q6h | slow bolus over 3–15 minutes"],
    warnings:[],notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:51, name:"Azithromycin 500mg", category:"antibiotic",
    tags:["azithromycin","macrolide","atypical pneumonia","antibiotic","Z-pack"],
    quickDose:"500 mg IV q24h infusion over 1–3 hours",
    preparation:"Dissolve in 5 ml WFI → dilute to 250 ml NS (2 mg/ml) over 1 hr\nOR 500 ml NS (1 mg/ml) over 3 hrs",
    concentration:"1–2 mg/ml",
    rate:"Minimum over 1 hour",
    dose:["500 mg q24h IV infusion","Over 1 hour (250 ml NS) or 3 hours (500 ml NS)"],
    warnings:["NOT for IM or IV bolus","Rapid infusion may cause arrhythmias and hypotension"],
    notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:52, name:"Benzylpenicillin (Penicillin G)", category:"antibiotic",
    tags:["benzylpenicillin","penicillin G","leptospirosis","antibiotic","gram positive"],
    quickDose:"2 MIU q6h (leptospirosis)",
    preparation:"IV: 1 MIU + 10 ml NS (100,000 IU/ml)\nIM: 1 MIU + 1.6 ml WFI",
    concentration:"100,000 IU/ml (IV)",
    rate:"IV bolus over 5 min",
    dose:["Leptospirosis: 2 MIU q6h","General: 50,000 IU/kg q6h (1 mg = 1,667 IU)","1 MIU = 600 mg"],
    warnings:[],notes:[],ref:"Frank Shann",
  },
  {
    id:53, name:"Cefepime 1g", category:"antibiotic",
    tags:["cefepime","cephalosporin","4th generation","antibiotic","pseudomonas","gram negative"],
    quickDose:"2 g IV q8h",
    preparation:"1 g + 10 ml WFI (bolus) or further dilute in 50 ml NS (infusion)",
    concentration:"20 mg/ml (infusion)",
    rate:"Bolus 3–5 min; Infusion 30 min",
    dose:["IV 2 g q8h | bolus 3–5 min or 30 min infusion"],
    warnings:[],notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:54, name:"Cefoperazone 1g", category:"antibiotic",
    tags:["cefoperazone","cephalosporin","3rd generation","antibiotic"],
    quickDose:"2 g IV q12h",
    preparation:"1 g + 10 ml WFI/NS",
    concentration:"100 mg/ml",
    rate:"IV bolus 3–5 min",
    dose:["IV 2 g q12h | bolus over 3–5 min"],
    warnings:[],notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:55, name:"Cefotaxime 1g", category:"antibiotic",
    tags:["cefotaxime","cephalosporin","3rd generation","antibiotic","meningitis","gram negative"],
    quickDose:"2 g IV q8h",
    preparation:"1 g + 5 ml WFI",
    concentration:"200 mg/ml",
    rate:"IV bolus 3–5 min",
    dose:["IV 2 g q8h | bolus over 3–5 min"],
    warnings:[],notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:56, name:"Ceftazidime 1g", category:"antibiotic",
    tags:["ceftazidime","cephalosporin","3rd generation","pseudomonas","antibiotic","gram negative"],
    quickDose:"2 g IV q6h",
    preparation:"1 g + 10 ml WFI",
    concentration:"100 mg/ml",
    rate:"IV bolus 3–5 min",
    dose:["IV 2 g q6h | bolus over 3–5 min"],
    warnings:[],notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:57, name:"Ceftriaxone 1g", category:"antibiotic",
    tags:["ceftriaxone","cephalosporin","3rd generation","antibiotic","meningitis","sepsis","gram negative"],
    quickDose:"2 g IV q12h over 30 min",
    preparation:"1 g reconstituted with 9.6 ml WFI/NS → further dilute in 50–100 ml NS",
    concentration:"10–40 mg/ml",
    rate:"IV infusion over 30 min",
    dose:["IV 2 g q12h | infusion over 30 min"],
    warnings:["IV bolus over 2–5 min may cause tachycardia, diaphoresis, restlessness, palpitations"],
    notes:["Prefer infusion over bolus"],
    ref:"Lexicomp; Micromedex",
  },
  {
    id:58, name:"Cefuroxime 750mg", category:"antibiotic",
    tags:["cefuroxime","cephalosporin","2nd generation","antibiotic"],
    quickDose:"1.5 g loading, then 750 mg q8h",
    preparation:"750 mg + 10 ml WFI",
    concentration:"75 mg/ml",
    rate:"IV bolus 3–5 min",
    dose:["Loading: 1.5 g IV bolus","Maintenance: 750 mg q8h | bolus over 3–5 min"],
    warnings:[],notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:59, name:"Cloxacillin 500mg", category:"antibiotic",
    tags:["cloxacillin","penicillin","MSSA","Staph aureus","antibiotic","gram positive"],
    quickDose:"2 g IV q4h",
    preparation:"500 mg + 10 ml WFI",
    concentration:"50 mg/ml",
    rate:"IV bolus 3–5 min",
    dose:["IV 2 g q4h | bolus over 3–5 min"],
    warnings:[],notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:60, name:"Meropenem 1g", category:"antibiotic",
    tags:["meropenem","carbapenem","broad spectrum","antibiotic","sepsis","gram negative","MDRO"],
    quickDose:"2 g IV q8h",
    preparation:"500 mg + 10 ml WFI/NS (50 mg/ml) OR 1 g + 20 ml WFI/NS",
    concentration:"50 mg/ml",
    rate:"IV bolus 3–5 min",
    dose:["IV 2 g q8h | bolus over 3–5 min"],
    warnings:[],notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:61, name:"Metronidazole 500mg", category:"antibiotic",
    tags:["metronidazole","flagyl","anaerobic","antibiotic","abdominal","surgical"],
    quickDose:"500 mg IV q8h over 30–60 min",
    preparation:"500 mg/100 ml — withdraw required dose, no further dilution needed",
    concentration:"5 mg/ml",
    rate:"IV infusion over 30–60 min (5 ml/min)",
    dose:["IV 500 mg q8h | infusion over 30–60 min"],
    warnings:[],notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:62, name:"Tazocin 4.5g (Pip-Tazo)", category:"antibiotic",
    tags:["tazocin","piperacillin","tazobactam","pip-tazo","broad spectrum","antibiotic","pseudomonas","gram negative"],
    quickDose:"4.5 g IV q6h over 30 min",
    preparation:"4.5 g + 20 ml NS → further dilute in 50 ml NS",
    concentration:"Per dilution",
    rate:"IV infusion over 30 min",
    dose:["IV 4.5 g q6h | infusion over 30 min"],
    warnings:[],notes:[],ref:"ETD HSAJB Protocol",
  },
  // ─── ELECTROLYTES ─────────────────────────────────────────
  {
    id:63, name:"Hyponatraemia Correction", category:"electrolyte",
    tags:["hyponatraemia","low sodium","Na","sodium","electrolyte","ODS","central pontine myelinosis","CPM"],
    quickDose:"Max correction: 12 mmol/24hr or 0.5 mmol/hr",
    preparation:"NaCl 3% (513 mmol/L) — preferred\nNaCl 0.9% (154 mmol/L) — may cause fluid overload",
    concentration:"NaCl 3%: 513 mmol/L",
    rate:"Max 0.5 mmol/hr correction rate",
    dose:["MAX CORRECTION RATE: ≤12 mmol/24hr OR ≤0.5 mmol/hr","Rapid correction → Osmotic Demyelinating Syndrome (ODS)","","Calculation:","1. Deficit = 0.6 × BW × (target Na − current Na)","2. Volume NaCl 3% = (1000/513) × deficit","3. Duration = deficit ÷ 0.5 mmol/hr","","Example (70 kg, Na 108 mmol/L):","Deficit = 0.6 × 70 × (130 − 108) = 924 mmol","Volume NaCl 3% = (1000/513) × 924 ≈ 1800 ml","Duration = 22 ÷ 0.5 = 44 hrs → run 41 ml/hr"],
    warnings:["Rapid correction → Osmotic Demyelinating Syndrome (ODS) / Central Pontine Myelinosis","Monitor sodium BD minimum — adjust rate based on serial results"],
    notes:["Prefer NaCl 3% over 0.9% NS to avoid fluid overload"],
    ref:"ETD HSAJB Protocol",
  },
  {
    id:64, name:"Hypernatraemia Correction", category:"electrolyte",
    tags:["hypernatraemia","high sodium","Na","sodium","dehydration","electrolyte","diabetes insipidus"],
    quickDose:"TBW deficit replaced over 48–72 hours",
    preparation:"Dextrose 5% for IV; plain water via NGT if intubated",
    concentration:"D5%",
    rate:"Over 48–72 hours (slow to avoid cerebral oedema)",
    dose:["TBW deficit (L) = 0.6 × BW × [(measured Na ÷ 150) − 1]","","Example (60 kg, Na 170 mmol/L):","Deficit = (60 × 0.6) × [(170/150) − 1] = 4.8 L","","Correct over 48 hours:","D5% 4800 ml over 48 hrs = 100 ml/hr","","If intubated with NGT:","Plain water via NGT: 2.4 L/day → 600 ml q6h"],
    warnings:["Correct SLOWLY over 48–72 hrs to avoid cerebral oedema","Monitor sodium serially throughout correction"],
    notes:[],ref:"ETD HSAJB Protocol",
  },
  {
    id:65, name:"Hypokalaemia Correction", category:"electrolyte",
    tags:["hypokalaemia","low potassium","KCl","potassium","electrolyte","periodic paralysis"],
    quickDose:"Rule of 2: 2 g KCl in 200 ml NS over 2 hrs",
    preparation:"2 g KCl in 100–200 ml NS\n1 g KCl = 13.4 mmol K",
    concentration:"Per dilution",
    rate:"Max 0.4 mmol/kg/hr peripheral; max 40 mEq/hr central",
    dose:["Rule of 2: 2 g KCl in 200 ml NS over 2 hours (standard)","OR: 2 g in 100 ml NS","","Max rate: 0.4 mmol/kg/hr","Example (50 kg): 0.4 × 50 = 20 mmol → 1.65 g over 1 hour","","Maintenance: 2–4 mmol/kg/day","50 kg → 100 mmol/day → 7.5 g/day","","Peripheral max: 100 mEq/100 ml | max rate 10 mEq/hr","Central max:    40 mEq/100 ml  | max rate 40 mEq/hr"],
    warnings:["Do ECG first — U waves or symptomatic → fast correction needed","Extravasation risk if concentration > 0.1 mEq/ml on peripheral line"],
    notes:["Fast correction for Periodic Paralysis or symptomatic hypokalaemia"],
    ref:"HSAJB Drug Reconstitution 2013; LexiComp",
  },
  {
    id:66, name:"Hyperkalaemia → See Cocktail Regime", category:"electrolyte",
    tags:["hyperkalaemia","high potassium","K","electrolyte","cardiac arrest"],
    quickDose:"Refer: Cocktail Regime (drug #10)",
    preparation:"Refer to Cocktail Regime entry",
    concentration:"—",rate:"—",
    dose:["See Cocktail Regime for full management protocol"],
    warnings:[],notes:[],ref:"See Cocktail Regime",
  },
];

// ─── HELPER COMPONENTS ────────────────────────────────────
const S = {
  app: { fontFamily:"system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", background:"#eef2f7", minHeight:"100vh" },
  header: { background:"#0a1628", padding:"16px 16px 0" },
  eyebrow: { fontSize:10, color:"#4a6080", letterSpacing:"0.16em", textTransform:"uppercase", marginBottom:2 },
  title: { fontSize:22, fontWeight:800, color:"#fff", letterSpacing:"-0.02em", marginBottom:14 },
  searchWrap: { position:"relative", marginBottom:0 },
  searchInput: { width:"100%", boxSizing:"border-box", background:"#142035", border:"1px solid #1e3050", borderRadius:10, padding:"11px 42px 11px 44px", color:"#fff", fontSize:15, outline:"none" },
  searchIcon: { position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", pointerEvents:"none", fontSize:15, color:"#4a6080" },
  searchClear: { position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", width:22, height:22, borderRadius:"50%", background:"#2a4060", border:"none", color:"#8aaccc", cursor:"pointer", fontSize:14, lineHeight:"22px", textAlign:"center" },
  catBar: { overflowX:"auto", display:"flex", gap:8, padding:"10px 0 14px", scrollbarWidth:"none" },
  catBtn: (active, color) => ({ flexShrink:0, padding:"5px 13px", borderRadius:20, border:`1px solid ${active ? "transparent" : "#1e3050"}`, fontSize:12, fontWeight:600, cursor:"pointer", background: active ? color : "transparent", color: active ? "#fff" : "#7090b0", transition:"all 0.12s" }),
  countBar: { padding:"8px 16px", fontSize:12, color:"#7090b0" },
  list: { padding:"0 12px 30px", display:"flex", flexDirection:"column", gap:8 },
  card: (borderColor) => ({ background:"#fff", border:"none", borderRadius:12, padding:"13px 14px 13px 16px", cursor:"pointer", textAlign:"left", display:"flex", alignItems:"center", gap:12, boxShadow:"0 1px 4px rgba(0,0,0,0.07)", borderLeft:`4px solid ${borderColor}` }),
  cardName: { fontWeight:700, fontSize:15, color:"#0a1628", marginBottom:3 },
  cardDose: { fontSize:12, color:"#64748b", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" },
  badge: (bg, color) => ({ fontSize:9, fontWeight:800, letterSpacing:"0.06em", padding:"3px 8px", borderRadius:6, background:bg, color, flexShrink:0 }),
  paedsBadge: { fontSize:9, fontWeight:800, background:"#f0fdf4", color:"#16a34a", borderRadius:4, padding:"1px 6px", marginLeft:4 },
};

// ─── LUCIDE ICON SET (MIT licensed · authentic Lucide 1.24 paths) ────
// Icons render as native React SVG children via createElement (no raw HTML),
// so they display identically on every browser & device (Chrome, Safari,
// Firefox, Edge, mobile WebViews) with zero network requests. Offline-safe.
const LUCIDE = {
  search: [["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]],
  flask: [["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}],["path",{d:"M6.453 15h11.094"}],["path",{d:"M8.5 2h7"}]],
  pill: [["path",{d:"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"}],["path",{d:"m8.5 8.5 7 7"}]],
  clock: [["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]],
  warn: [["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]],
  note: [["path",{d:"M8 2v4"}],["path",{d:"M12 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"16",height:"18",x:"4",y:"4",rx:"2"}],["path",{d:"M8 10h6"}],["path",{d:"M8 14h8"}],["path",{d:"M8 18h5"}]],
  chart: [["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]],
  snow: [["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]],
  drop: [["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]],
  calc: [["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18"}],["path",{d:"M16 10h.01"}],["path",{d:"M12 10h.01"}],["path",{d:"M8 10h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M8 18h.01"}]],
  child: [["path",{d:"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"}],["path",{d:"M15 12h.01"}],["path",{d:"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"}],["path",{d:"M9 12h.01"}]],
  adult: [["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}],["circle",{cx:"12",cy:"7",r:"4"}]],
  phone: [["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]],
  info: [["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]],
  syringe: [["path",{d:"m18 2 4 4"}],["path",{d:"m17 7 3-3"}],["path",{d:"M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"}],["path",{d:"m9 11 4 4"}],["path",{d:"m5 19-3 3"}],["path",{d:"m14 4 6 6"}]],
  spark: [["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]],
  doc: [["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]],
  dev: [["path",{d:"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"}],["path",{d:"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"}]],
  offline: [["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]],
  check: [["path",{d:"M20 6 9 17l-5-5"}]],
  shield: [["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]],
  heart: [["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}],["path",{d:"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"}]],
  point: [["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]],
  vial: [["path",{d:"M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5c-1.4 0-2.5-1.1-2.5-2.5V2"}],["path",{d:"M8.5 2h7"}],["path",{d:"M14.5 16h-5"}]],
  activity: [["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]],
  stethoscope: [["path",{d:"M11 2v2"}],["path",{d:"M5 2v2"}],["path",{d:"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"}],["path",{d:"M8 15a6 6 0 0 0 12 0v-3"}],["circle",{cx:"20",cy:"10",r:"2"}]],
  thermometer: [["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]],
};
function Icon({ name, size = 16, color = "currentColor", stroke = 2 }) {
  const els = LUCIDE[name] || LUCIDE.info;
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, display: "block" }}
      aria-hidden="true"
    >
      {els.map((el, i) => createElement(el[0], { key: i, ...el[1] }))}
    </svg>
  );
}

function Sect({ title, icon, children, accent, border }) {
  return (
    <div style={{ margin:"10px 12px 0", background:accent||"#fff", borderRadius:12, padding:"14px", border:`1px solid ${border||"#e2e8f0"}` }}>
      <div style={{ fontSize:11, fontWeight:700, color:"#64748b", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:10, display:"flex", alignItems:"center", gap:7 }}>
        {typeof icon === "string" && icon.length <= 3 && !/[a-z]/.test(icon) ? <span>{icon}</span> : <Icon name={icon} size={15} color="#64748b" />}{title}
      </div>
      {children}
    </div>
  );
}

function DrugTable({ data }) {
  if (!data) return null;
  return (
    <div style={{ overflowX:"auto", borderRadius:8, border:"1px solid #e2e8f0", marginTop:8 }}>
      <div style={{ padding:"8px 12px", background:"#f8fafc", borderBottom:"1px solid #e2e8f0" }}>
        <div style={{ fontSize:12, fontWeight:600, color:"#1e293b" }}>{data.title}</div>
        <div style={{ fontSize:10, color:"#94a3b8", marginTop:1 }}>Strength: {data.strength}</div>
      </div>
      <table style={{ borderCollapse:"collapse", fontSize:11, minWidth:"100%" }}>
        <thead>
          <tr>
            <th style={{ padding:"6px 10px", background:"#1e293b", color:"#94a3b8", textAlign:"left", position:"sticky", left:0, zIndex:1, minWidth:60, whiteSpace:"nowrap", fontSize:10 }}>{data.unit}</th>
            {data.weights.map(w => (
              <th key={w} style={{ padding:"6px 5px", background:"#1e293b", color:"#fff", textAlign:"center", minWidth:34 }}>{w}kg</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.doses.map((dose, di) => (
            <tr key={di}>
              <td style={{ padding:"5px 10px", fontWeight:700, color:"#1d4ed8", position:"sticky", left:0, background:di%2?"#dbeafe":"#eff6ff", borderRight:"2px solid #93c5fd", fontSize:12, whiteSpace:"nowrap" }}>{dose}</td>
              {data.rates[di].map((r, wi) => (
                <td key={wi} style={{ padding:"5px 5px", color:"#374151", textAlign:"center", background:di%2?"#f8fafc":"#fff" }}>{r}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── ABOUT SCREEN ────────────────────────────────────────
function About({ onBack }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const row = (label, value) => (
    <div style={{ display:"flex", flexDirection:"column", gap:2, paddingBottom:12, borderBottom:"1px solid #e2e8f0", marginBottom:12 }}>
      <span style={{ fontSize:10, fontWeight:700, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.1em" }}>{label}</span>
      <span style={{ fontSize:14, color:"#0f172a", lineHeight:1.6 }}>{value}</span>
    </div>
  );
  return (
    <div style={{ fontFamily:"system-ui, -apple-system, sans-serif", background:"#eef2f7", minHeight:"100vh", paddingBottom:60 }}>
      {/* Header */}
      <div style={{ background:"#0a1628", padding:"12px 16px", display:"flex", alignItems:"center", gap:10, position:"sticky", top:0, zIndex:20 }}>
        <button onClick={onBack} style={{ background:"#142035", border:"1px solid #1e3050", color:"#8aaccc", borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:13, fontWeight:600, flexShrink:0 }}>← Back</button>
        <div style={{ fontWeight:700, color:"#fff", fontSize:15 }}>About this App</div>
      </div>

      {/* App identity banner */}
      <div style={{ background:"linear-gradient(135deg, #0a1628, #1e3a5f)", padding:"28px 20px 24px", textAlign:"center" }}>
        <div style={{ width:72, height:72, margin:"0 auto 12px", borderRadius:18, background:"linear-gradient(135deg,#2563eb,#1e40af)", display:"flex", alignItems:"center", justifyContent:"center" }}><Icon name="syringe" size={36} color="#fff" stroke={2} /></div>
        <div style={{ fontSize:22, fontWeight:800, color:"#fff", letterSpacing:"-0.02em" }}>IV Drug Handbook</div>
        <div style={{ fontSize:13, color:"#7090b0", marginTop:4 }}>Emergency &amp; Trauma Department Reference</div>
        <div style={{ marginTop:12, display:"inline-block", background:"rgba(37,99,235,0.25)", border:"1px solid rgba(37,99,235,0.4)", borderRadius:20, padding:"4px 14px", fontSize:11, color:"#93c5fd", fontWeight:700, letterSpacing:"0.08em" }}>VERSION 1.0</div>
      </div>

      {/* About card */}
      <div style={{ margin:"12px 12px 0", background:"#fff", borderRadius:12, padding:"16px", border:"1px solid #e2e8f0" }}>
        <div style={{ fontSize:11, fontWeight:700, color:"#64748b", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:14 }}><Icon name="info" size={13} color="#64748b" /><span style={{marginLeft:6}}>About this App</span></div>
        <div style={{ fontSize:14, color:"#334155", lineHeight:1.75 }}>
          A mobile clinical quick-reference combining four ED drug protocols from HSAJB, JKN Selangor, and Hospital Bintulu (adult &amp; paediatric). Use the <b>Protocol</b> selector at the top to switch between them. This app is <b>strictly a reference tool</b> — it does not replace clinical judgement, institutional guidelines, or pharmacy advice.
        </div>
      </div>

      {/* Developer card */}
      <div style={{ margin:"10px 12px 0", background:"#fff", borderRadius:12, padding:"16px", border:"1px solid #e2e8f0" }}>
        <div style={{ fontSize:11, fontWeight:700, color:"#64748b", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:14 }}><Icon name="dev" size={13} color="#64748b" /><span style={{marginLeft:6}}>Developer</span></div>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:52, height:52, borderRadius:"50%", background:"linear-gradient(135deg, #2563eb, #7c3aed)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:"#fff", fontWeight:800, fontSize:19, letterSpacing:"0.5px" }}>JC</div>
          <div>
            <div style={{ fontSize:17, fontWeight:800, color:"#0a1628" }}>Jerry Chieng</div>
            <div style={{ fontSize:13, color:"#64748b", marginTop:2 }}>Penolong Pegawai Perubatan (AMO)</div>
            <div style={{ fontSize:13, color:"#64748b" }}>Emergency &amp; Trauma Department</div>
          </div>
        </div>
        <div style={{ marginTop:14, paddingTop:14, borderTop:"1px solid #f1f5f9" }}>
          {row("Role", "App Design, Data Structuring & Development")}
          {row("Platform", "React Web App · Capacitor Mobile (Android / iOS)")}
        </div>
      </div>

      {/* Data source card */}
      <div style={{ margin:"10px 12px 0", background:"#fff", borderRadius:12, padding:"16px", border:"1px solid #e2e8f0" }}>
        <div style={{ fontSize:11, fontWeight:700, color:"#64748b", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:14 }}><Icon name="doc" size={13} color="#64748b" /><span style={{marginLeft:6}}>Data Sources</span></div>

        <div style={{ paddingBottom:14, borderBottom:"1px solid #f1f5f9", marginBottom:14 }}>
          <div style={{ fontSize:11, fontWeight:800, color:"#2563eb", marginBottom:4 }}>① HSAJB — ED INFUSIONS (66)</div>
          <div style={{ fontSize:13, color:"#334155", lineHeight:1.6, fontStyle:"italic" }}>"IV Drugs Preparation and Administration in Emergency and Trauma Department"</div>
          <div style={{ fontSize:12, color:"#64748b", marginTop:4 }}>Emergency &amp; Trauma Dept, Hospital Sultanah Aminah Johor Bahru</div>
        </div>

        <div style={{ paddingBottom:14, borderBottom:"1px solid #f1f5f9", marginBottom:14 }}>
          <div style={{ fontSize:11, fontWeight:800, color:"#0d9488", marginBottom:4 }}>② JKN SELANGOR — DILUTION PROTOCOL (118)</div>
          <div style={{ fontSize:13, color:"#334155", lineHeight:1.6, fontStyle:"italic" }}>"Dilution Protocol, 1st Edition 2017"</div>
          <div style={{ fontSize:12, color:"#64748b", marginTop:4 }}>Bahagian Perkhidmatan Farmasi, JKN Selangor, KKM</div>
        </div>

        <div style={{ paddingBottom:14, borderBottom:"1px solid #f1f5f9", marginBottom:14 }}>
          <div style={{ fontSize:11, fontWeight:800, color:"#ea580c", marginBottom:4 }}>③ BINTULU ETD — ADULT (88)</div>
          <div style={{ fontSize:13, color:"#334155", lineHeight:1.6, fontStyle:"italic" }}>"Drug Dilution Chart"</div>
          <div style={{ fontSize:12, color:"#64748b", marginTop:4 }}>Emergency &amp; Trauma Dept, Hospital Bintulu</div>
        </div>

        <div style={{ paddingBottom:14, borderBottom:"1px solid #f1f5f9", marginBottom:14 }}>
          <div style={{ fontSize:11, fontWeight:800, color:"#16a34a", marginBottom:4 }}>④ BINTULU ETD — PAEDIATRIC (18)</div>
          <div style={{ fontSize:13, color:"#334155", lineHeight:1.6, fontStyle:"italic" }}>"Common Drug Dilution in Paediatric"</div>
          <div style={{ fontSize:12, color:"#64748b", marginTop:4 }}>Emergency &amp; Trauma Dept, Hospital Bintulu</div>
        </div>

        <div style={{ paddingBottom:14, borderBottom:"1px solid #f1f5f9", marginBottom:14 }}>
          <div style={{ fontSize:11, fontWeight:800, color:"#7c3aed", marginBottom:4 }}>⑤ KKM PAEDIATRIC PROTOCOL (Calculator)</div>
          <div style={{ fontSize:13, color:"#334155", lineHeight:1.6, fontStyle:"italic" }}>"Paediatric Protocols for Malaysian Hospitals, 5th Edition (2025)"</div>
          <div style={{ fontSize:12, color:"#64748b", marginTop:4 }}>Ministry of Health Malaysia · Weight-based dose calculator</div>
        </div>

        <div>
          <div style={{ fontSize:11, fontWeight:800, color:"#0891b2", marginBottom:4 }}>⑥ MPS-YPC PAEDIATRIC DOSING GUIDE (Calculator)</div>
          <div style={{ fontSize:13, color:"#334155", lineHeight:1.6, fontStyle:"italic" }}>"A Quick Guide to Paediatric Dosing for Pharmacists"</div>
          <div style={{ fontSize:12, color:"#64748b", marginTop:4 }}>Malaysian Pharmacists Society, Young Pharmacists Chapter · ref. Frank Shann 17th Ed &amp; MIMS Malaysia</div>
          <div style={{ fontSize:11, color:"#94a3b8", marginTop:4 }}>mpsypc.com.my/publications</div>
        </div>
      </div>

      {/* Pharmacy / reference-only note */}
      <div style={{ margin:"10px 12px 0", background:"#eff6ff", borderRadius:12, padding:"14px", border:"1px solid #93c5fd" }}>
        <div style={{ fontSize:11, fontWeight:700, color:"#1e40af", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:8, display:"flex", alignItems:"center", gap:6 }}><Icon name="phone" size={13} color="#1e40af" />When in doubt</div>
        <div style={{ fontSize:13, color:"#1e3a8a", lineHeight:1.75 }}>
          Protocols differ between hospitals. Always follow your own institution's current guideline. For any clarification on preparation, dilution, or compatibility, <b>call or consult your local hospital pharmacy</b>.
        </div>
      </div>

      {/* Disclaimer */}
      <div style={{ margin:"10px 12px 0", background:"#fffbeb", borderRadius:12, padding:"14px", border:"1px solid #fbbf24" }}>
        <div style={{ fontSize:11, fontWeight:700, color:"#92400e", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:8 }}>⚠️ Disclaimer</div>
        <div style={{ fontSize:13, color:"#78350f", lineHeight:1.75 }}>
          This application is intended for clinical reference only. Drug doses, preparations, and protocols should always be verified with the prescribing physician and current institutional guidelines. The developer assumes no liability for clinical decisions made based on this application.
        </div>
      </div>

      <div style={{ textAlign:"center", padding:"20px 16px 30px", fontSize:11, color:"#94a3b8" }}>
        Built for Emergency Medicine in Malaysia
      </div>
    </div>
  );
}

// ─── DRUG DETAIL VIEW ─────────────────────────────────────
function Detail({ drug, onBack }) {
  const cat = CAT[drug.category] || CAT.other;
  const tables = drug.tables || (drug.table ? [drug.table] : []);
  const [tab, setTab] = useState(0);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div style={{ fontFamily:"system-ui, -apple-system, sans-serif", background:"#eef2f7", minHeight:"100vh", paddingBottom:60 }}>
      {/* Sticky Header */}
      <div style={{ position:"sticky", top:0, zIndex:20, background:"#0a1628", padding:"12px 16px", display:"flex", alignItems:"center", gap:10 }}>
        <button onClick={onBack} style={{ background:"#142035", border:"1px solid #1e3050", color:"#8aaccc", borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:13, fontWeight:600, flexShrink:0 }}>← Back</button>
        <div style={{ flex:1, fontWeight:700, color:"#fff", fontSize:14, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{drug.name}</div>
        <span style={{ flexShrink:0, background:cat.c, color:"#fff", fontSize:9, fontWeight:800, padding:"4px 8px", borderRadius:10, letterSpacing:"0.06em" }}>{cat.label.toUpperCase()}</span>
      </div>

      {/* Quick Dose Banner */}
      <div style={{ background:cat.c, padding:"18px 16px 14px", backgroundImage:`linear-gradient(135deg, ${cat.c} 60%, ${cat.c}aa)` }}>
        <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.14em", marginBottom:5 }}><span style={{display:"inline-flex",alignItems:"center",gap:5}}><Icon name="spark" size={12} color="rgba(255,255,255,0.7)" />Quick Dose</span></div>
        <div style={{ fontSize:20, fontWeight:800, color:"#fff", lineHeight:1.25 }}>{drug.quickDose}</div>
        {drug.isPaeds && (
          <span style={{ marginTop:10, display:"inline-block", background:"rgba(0,0,0,0.25)", color:"#fff", fontSize:10, fontWeight:700, padding:"3px 10px", borderRadius:10 }}>PAEDIATRIC DOSE</span>
        )}
      </div>

      {/* Preparation */}
      <Sect title="Preparation" icon="flask">
        <div style={{ fontSize:14, color:"#1e293b", lineHeight:1.75, whiteSpace:"pre-line", fontWeight:500 }}>{drug.preparation}</div>
        {drug.concentration && (
          <div style={{ marginTop:10, display:"inline-flex", alignItems:"center", background:"#dbeafe", borderRadius:6, padding:"5px 12px", gap:6 }}>
            <span style={{ fontSize:10, color:"#2563eb", fontWeight:800, textTransform:"uppercase" }}>Concentration</span>
            <span style={{ fontSize:13, color:"#1d4ed8", fontWeight:700 }}>{drug.concentration}</span>
          </div>
        )}
      </Sect>

      {/* Rate */}
      {drug.rate && (
        <Sect title="Rate" icon="clock" accent="#f8faff" border="#bfdbfe">
          <div style={{ fontSize:16, color:"#0f172a", fontWeight:700, lineHeight:1.7, whiteSpace:"pre-line" }}>{drug.rate}</div>
        </Sect>
      )}

      {/* Dosing */}
      <Sect title="Dosing" icon="pill">
        {drug.dose.map((ln, i) =>
          ln === "" ? <div key={i} style={{ height:6 }} /> :
          <div key={i} style={{ fontSize:14, color:"#1e293b", lineHeight:1.65, marginBottom:1 }}>{ln}</div>
        )}
      </Sect>

      {/* Warnings */}
      {drug.warnings?.length > 0 && (
        <Sect title="Warnings" icon="warn" accent="#fffbeb" border="#fbbf24">
          {drug.warnings.map((w, i) => (
            <div key={i} style={{ display:"flex", gap:8, marginBottom:8, alignItems:"flex-start" }}>
              <span style={{ flexShrink:0, fontSize:14, marginTop:1 }}>⚠</span>
              <span style={{ fontSize:14, color:"#78350f", lineHeight:1.6 }}>{w}</span>
            </div>
          ))}
        </Sect>
      )}

      {/* Notes */}
      {drug.notes?.length > 0 && (
        <Sect title="Notes" icon="note" accent="#f0fdf4" border="#86efac">
          {drug.notes.map((n, i) => (
            <div key={i} style={{ display:"flex", gap:8, marginBottom:6, alignItems:"flex-start" }}>
              <span style={{ flexShrink:0, color:"#16a34a", marginTop:1 }}>•</span>
              <span style={{ fontSize:14, color:"#14532d", lineHeight:1.6 }}>{n}</span>
            </div>
          ))}
        </Sect>
      )}

      {/* Infusion Table(s) */}
      {tables.length > 0 && (
        <Sect title="Infusion Table" icon="chart">
          {tables.length > 1 && (
            <div style={{ display:"flex", gap:8, marginBottom:12, flexWrap:"wrap" }}>
              {tables.map((t, i) => (
                <button key={i} onClick={() => setTab(i)} style={{ padding:"6px 14px", borderRadius:8, border:"none", cursor:"pointer", fontSize:12, fontWeight:600, background:tab===i?"#2563eb":"#e2e8f0", color:tab===i?"#fff":"#64748b" }}>{t.label||`Table ${i+1}`}</button>
              ))}
            </div>
          )}
          <DrugTable data={tables[tab]} />
        </Sect>
      )}

      {/* Reference */}
      {drug.ref && (
        <div style={{ margin:"10px 12px 0", padding:"10px 14px", background:"#f1f5f9", borderRadius:10, border:"1px solid #e2e8f0" }}>
          <div style={{ fontSize:10, fontWeight:700, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:4 }}>Reference</div>
          <div style={{ fontSize:12, color:"#64748b", lineHeight:1.5 }}>{drug.ref}</div>
        </div>
      )}

      <PharmacyNote />

      <div style={{ margin:"12px 12px 0", textAlign:"center", fontSize:11, color:"#94a3b8", lineHeight:1.6 }}>
        Strictly a reference · Always verify with prescriber
      </div>
    </div>
  );
}

// ─── DILUTION PROTOCOL DETAIL VIEW ───────────────────────
function DilutionDetail({ drug, onBack }) {
  const cat = CAT[drug.category] || CAT.other;
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const ListBlock = ({ title, icon, items, accent, border, textColor }) => {
    if (!items || items.length === 0) return null;
    return (
      <Sect title={title} icon={icon} accent={accent} border={border}>
        {items.map((ln, i) => {
          const isBullet = ln.startsWith("•");
          const isSub = /^(IV|IM|SC|Slow IV|IV infusion|IV bolus|Continuous|IT|Intermittent|Direct)/i.test(ln) && !isBullet;
          return (
            <div key={i} style={{
              fontSize:14, lineHeight:1.6, color: textColor || "#1e293b",
              fontWeight: isSub ? 700 : 400,
              paddingLeft: isBullet ? 12 : 0,
              marginTop: isSub && i > 0 ? 8 : 2,
              marginBottom: 2,
            }}>{ln}</div>
          );
        })}
      </Sect>
    );
  };

  return (
    <div style={{ fontFamily:"system-ui, -apple-system, sans-serif", background:"#eef2f7", minHeight:"100vh", paddingBottom:60 }}>
      {/* Sticky Header */}
      <div style={{ position:"sticky", top:0, zIndex:20, background:"#0a1628", padding:"12px 16px", display:"flex", alignItems:"center", gap:10 }}>
        <button onClick={onBack} style={{ background:"#142035", border:"1px solid #1e3050", color:"#8aaccc", borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:13, fontWeight:600, flexShrink:0 }}>← Back</button>
        <div style={{ flex:1, fontWeight:700, color:"#fff", fontSize:14, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{drug.name}</div>
        {drug.ham && <span style={{ flexShrink:0, background:"#dc2626", color:"#fff", fontSize:9, fontWeight:800, padding:"4px 8px", borderRadius:10 }}>⚠ HIGH ALERT</span>}
      </div>

      {/* Name + brand banner */}
      <div style={{ background:cat.c, padding:"18px 16px 16px", backgroundImage:`linear-gradient(135deg, ${cat.c} 60%, ${cat.c}aa)` }}>
        <div style={{ fontSize:22, fontWeight:800, color:"#fff", lineHeight:1.2 }}>{drug.name}</div>
        {drug.brand && <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)", marginTop:6, lineHeight:1.5, display:"flex", alignItems:"center", gap:6 }}><Icon name="pill" size={14} color="rgba(255,255,255,0.8)" />{drug.brand}</div>}
        <div style={{ marginTop:10, display:"flex", gap:8, flexWrap:"wrap" }}>
          <span style={{ background:"rgba(0,0,0,0.22)", color:"#fff", fontSize:10, fontWeight:700, padding:"3px 10px", borderRadius:10, letterSpacing:"0.05em" }}>{cat.label.toUpperCase()}</span>
          {drug.diluent && drug.diluent !== "—" && (
            <span style={{ background:"rgba(255,255,255,0.18)", color:"#fff", fontSize:10, fontWeight:700, padding:"3px 10px", borderRadius:10 }}>DILUENT: {drug.diluent}</span>
          )}
        </div>
      </div>

      <ListBlock title="Reconstitution" icon="vial" items={drug.reconstitution} />
      <ListBlock title="Further Dilution" icon="flask" items={drug.dilution} accent="#f8faff" border="#bfdbfe" />

      {/* Diluent highlight */}
      {drug.diluent && drug.diluent !== "—" && (
        <Sect title="Compatible Diluent" icon="drop" accent="#f0fdfa" border="#5eead4">
          <div style={{ fontSize:15, color:"#0f766e", fontWeight:700 }}>{drug.diluent}</div>
        </Sect>
      )}

      <ListBlock title="Administration & Rate" icon="clock" items={drug.administration} />
      <ListBlock title="Calculation Example" icon="calc" items={drug.calculation} accent="#faf5ff" border="#d8b4fe" textColor="#581c87" />

      {/* Storage */}
      {drug.storage && (drug.storage.recon || drug.storage.dil) && (
        <Sect title="Storage & Stability" icon="snow" accent="#eff6ff" border="#bfdbfe">
          {drug.storage.recon && (
            <div style={{ display:"flex", justifyContent:"space-between", padding:"6px 0", borderBottom:"1px solid #e2e8f0" }}>
              <span style={{ fontSize:13, color:"#64748b" }}>After reconstitution</span>
              <span style={{ fontSize:13, color:"#0f172a", fontWeight:600, textAlign:"right" }}>{drug.storage.recon}</span>
            </div>
          )}
          {drug.storage.dil && (
            <div style={{ display:"flex", justifyContent:"space-between", padding:"6px 0" }}>
              <span style={{ fontSize:13, color:"#64748b" }}>After dilution</span>
              <span style={{ fontSize:13, color:"#0f172a", fontWeight:600, textAlign:"right" }}>{drug.storage.dil}</span>
            </div>
          )}
        </Sect>
      )}

      <ListBlock title="Remarks" icon="warn" items={drug.remarks} accent="#fffbeb" border="#fbbf24" textColor="#78350f" />

      {/* Reference */}
      <div style={{ margin:"10px 12px 0", padding:"10px 14px", background:"#f1f5f9", borderRadius:10, border:"1px solid #e2e8f0" }}>
        <div style={{ fontSize:10, fontWeight:700, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:4 }}>Source</div>
        <div style={{ fontSize:12, color:"#64748b", lineHeight:1.5 }}>Dilution Protocol 1st Ed (2017) · Bahagian Perkhidmatan Farmasi, JKN Selangor, KKM</div>
      </div>

      <PharmacyNote />

      <div style={{ margin:"12px 12px 0", textAlign:"center", fontSize:11, color:"#94a3b8", lineHeight:1.6 }}>
        Strictly a reference · Verify with package insert &amp; prescriber
      </div>
    </div>
  );
}

// ─── BINTULU ADULT DETAIL VIEW ───────────────────────────
function BintuluAdultDetail({ drug, onBack }) {
  const cat = CAT[drug.category] || CAT.other;
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const Field = ({ label, value }) => {
    if (!value) return null;
    return (
      <div style={{ marginBottom:8 }}>
        <div style={{ fontSize:10, fontWeight:700, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:2 }}>{label}</div>
        <div style={{ fontSize:14, color:"#1e293b", lineHeight:1.55, whiteSpace:"pre-line" }}>{value}</div>
      </div>
    );
  };

  return (
    <div style={{ fontFamily:"system-ui, -apple-system, sans-serif", background:"#eef2f7", minHeight:"100vh", paddingBottom:60 }}>
      <div style={{ position:"sticky", top:0, zIndex:20, background:"#0a1628", padding:"12px 16px", display:"flex", alignItems:"center", gap:10 }}>
        <button onClick={onBack} style={{ background:"#142035", border:"1px solid #1e3050", color:"#8aaccc", borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:13, fontWeight:600, flexShrink:0 }}>← Back</button>
        <div style={{ flex:1, fontWeight:700, color:"#fff", fontSize:14, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{drug.name}</div>
        <span style={{ flexShrink:0, background:cat.c, color:"#fff", fontSize:9, fontWeight:800, padding:"4px 8px", borderRadius:10 }}>{cat.label.toUpperCase()}</span>
      </div>

      <div style={{ background:cat.c, padding:"18px 16px 16px", backgroundImage:`linear-gradient(135deg, ${cat.c} 60%, ${cat.c}aa)` }}>
        <div style={{ fontSize:22, fontWeight:800, color:"#fff", lineHeight:1.2 }}>{drug.name}</div>
        {drug.strength && <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)", marginTop:6, display:"flex", alignItems:"center", gap:6 }}><Icon name="pill" size={14} color="rgba(255,255,255,0.8)" />{drug.strength}</div>}
      </div>

      {/* Each indication row = one card */}
      {drug.rows.map((r, i) => (
        <div key={i} style={{ margin:"10px 12px 0", background:"#fff", borderRadius:12, padding:"14px", border:"1px solid #e2e8f0" }}>
          {r.indication && (
            <div style={{ display:"inline-block", background:cat.bg, color:cat.c, fontSize:12, fontWeight:800, padding:"4px 10px", borderRadius:8, marginBottom:12 }}>{r.indication}</div>
          )}
          <Field label="Dose" value={r.dose} />
          {(r.bolus_dilution || r.bolus_rate) && (
            <div style={{ background:"#f8faff", borderRadius:8, padding:"10px", marginBottom:8, border:"1px solid #bfdbfe" }}>
              <div style={{ fontSize:10, fontWeight:800, color:"#2563eb", textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:6 }}><span style={{display:"inline-flex",alignItems:"center",gap:5}}><Icon name="syringe" size={12} color="#2563eb" />IV Bolus / Intermittent</span></div>
              <Field label="Dilution" value={r.bolus_dilution} />
              <Field label="Rate" value={r.bolus_rate} />
            </div>
          )}
          {(r.cont_drugvol || r.cont_diluent_rate || r.cont_maxconc) && (
            <div style={{ background:"#f0fdfa", borderRadius:8, padding:"10px", marginBottom:8, border:"1px solid #5eead4" }}>
              <div style={{ fontSize:10, fontWeight:800, color:"#0d9488", textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:6 }}><span style={{display:"inline-flex",alignItems:"center",gap:5}}><Icon name="clock" size={12} color="#0d9488" />Continuous Infusion</span></div>
              <Field label="Drug Volume" value={r.cont_drugvol} />
              <Field label="Diluent & Rate" value={r.cont_diluent_rate} />
              <Field label="Max Concentration" value={r.cont_maxconc} />
            </div>
          )}
          {r.remarks && (
            <div style={{ background:"#fffbeb", borderRadius:8, padding:"10px", border:"1px solid #fbbf24" }}>
              <div style={{ fontSize:10, fontWeight:800, color:"#92400e", textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:4 }}><span style={{display:"inline-flex",alignItems:"center",gap:5}}><Icon name="warn" size={12} color="#92400e" />Remarks</span></div>
              <div style={{ fontSize:13, color:"#78350f", lineHeight:1.6, whiteSpace:"pre-line" }}>{r.remarks}</div>
            </div>
          )}
        </div>
      ))}

      <div style={{ margin:"10px 12px 0", padding:"10px 14px", background:"#f1f5f9", borderRadius:10, border:"1px solid #e2e8f0" }}>
        <div style={{ fontSize:10, fontWeight:700, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:4 }}>Source</div>
        <div style={{ fontSize:12, color:"#64748b", lineHeight:1.5 }}>Drug Dilution Chart · Emergency &amp; Trauma Department, Hospital Bintulu</div>
      </div>

      <PharmacyNote />
    </div>
  );
}

// ─── BINTULU PAEDIATRIC DETAIL VIEW ──────────────────────
function BintuluPaedsDetail({ drug, onBack }) {
  const cat = CAT[drug.category] || CAT.other;
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div style={{ fontFamily:"system-ui, -apple-system, sans-serif", background:"#eef2f7", minHeight:"100vh", paddingBottom:60 }}>
      <div style={{ position:"sticky", top:0, zIndex:20, background:"#0a1628", padding:"12px 16px", display:"flex", alignItems:"center", gap:10 }}>
        <button onClick={onBack} style={{ background:"#142035", border:"1px solid #1e3050", color:"#8aaccc", borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:13, fontWeight:600, flexShrink:0 }}>← Back</button>
        <div style={{ flex:1, fontWeight:700, color:"#fff", fontSize:14, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{drug.name}</div>
        <span style={{ flexShrink:0, background:"#16a34a", color:"#fff", fontSize:9, fontWeight:800, padding:"4px 8px", borderRadius:10 }}>PAEDS</span>
      </div>

      <div style={{ background:cat.c, padding:"18px 16px 16px", backgroundImage:`linear-gradient(135deg, ${cat.c} 60%, ${cat.c}aa)` }}>
        <div style={{ fontSize:22, fontWeight:800, color:"#fff", lineHeight:1.2 }}>{drug.name}</div>
        <span style={{ marginTop:10, display:"inline-block", background:"rgba(0,0,0,0.22)", color:"#fff", fontSize:10, fontWeight:700, padding:"3px 10px", borderRadius:10 }}>PAEDIATRIC</span>
      </div>

      {drug.dilution && (
        <Sect title="Dilution" icon="flask" accent="#f8faff" border="#bfdbfe">
          <div style={{ fontSize:15, color:"#0f172a", fontWeight:600, lineHeight:1.6, whiteSpace:"pre-line" }}>{drug.dilution}</div>
        </Sect>
      )}
      <Sect title="Dose" icon="pill">
        <div style={{ fontSize:16, color:"#0f172a", fontWeight:700, lineHeight:1.6, whiteSpace:"pre-line" }}>{drug.dose}</div>
      </Sect>
      {drug.remarks && (
        <Sect title="Remarks" icon="warn" accent="#fffbeb" border="#fbbf24">
          <div style={{ fontSize:14, color:"#78350f", lineHeight:1.6, whiteSpace:"pre-line" }}>{drug.remarks}</div>
        </Sect>
      )}

      <div style={{ margin:"10px 12px 0", padding:"10px 14px", background:"#f1f5f9", borderRadius:10, border:"1px solid #e2e8f0" }}>
        <div style={{ fontSize:10, fontWeight:700, color:"#94a3b8", textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:4 }}>Source</div>
        <div style={{ fontSize:12, color:"#64748b", lineHeight:1.5 }}>Common Drug Dilution in Paediatric · Emergency &amp; Trauma Department, Hospital Bintulu</div>
      </div>

      <PharmacyNote />
    </div>
  );
}

// ─── SHARED PHARMACY / DISCLAIMER NOTE ───────────────────
function PharmacyNote() {
  return (
    <div style={{ margin:"12px 12px 0", background:"#eff6ff", borderRadius:12, padding:"14px", border:"1px solid #93c5fd" }}>
      <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
        <span style={{ flexShrink:0, marginTop:1 }}><Icon name="phone" size={18} color="#2563eb" /></span>
        <div>
          <div style={{ fontSize:13, fontWeight:700, color:"#1e40af", marginBottom:3 }}>Need more information?</div>
          <div style={{ fontSize:13, color:"#1e3a8a", lineHeight:1.6 }}>
            For clarification on any preparation, compatibility, or dose, please <b>call or consult your local hospital pharmacy</b>. This app is strictly a quick reference — always verify before administration.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────
// ─── WEIGHT-BASED DOSE CALCULATOR ─────────────────────────
function Calculator({ onBack }) {
  const [weight, setWeight] = useState("");
  const [group, setGroup] = useState("paeds");
  const [selId, setSelId] = useState(null);
  const [q, setQ] = useState("");
  const [altStrength, setAltStrength] = useState({});
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const w = parseFloat(weight);
  const validW = !isNaN(w) && w > 0 && w < 400;

  const list = useMemo(() => {
    const query = q.toLowerCase().trim();
    return CALC_DRUGS
      .filter(d => d.group === group)
      .filter(d => !query || d.name.toLowerCase().includes(query) || d.indication.toLowerCase().includes(query))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [group, q]);

  const sel = CALC_DRUGS.find(d => d.id === selId);

  const round = (n) => {
    if (n >= 100) return Math.round(n);
    if (n >= 10) return Math.round(n * 10) / 10;
    return Math.round(n * 100) / 100;
  };

  const compute = (d) => {
    if (!validW) return null;
    let low, high, capped = false, capNote = "";
    if (d.type === "perkg") {
      low = high = d.dosePerKg * w;
    } else {
      low = d.doseLow * w;
      high = d.doseHigh * w;
    }
    // apply per-kg max
    if (d.maxPerKg) {
      const cap = d.maxPerKg * w;
      if (high > cap) { high = cap; capped = true; capNote = d.maxNote; }
      if (low > cap) { low = cap; }
    }
    // apply absolute max
    if (d.maxDose) {
      if (high > d.maxDose) { high = d.maxDose; capped = true; capNote = d.maxNote; }
      if (low > d.maxDose) { low = d.maxDose; }
    }
    // apply absolute min
    if (d.minDose) {
      if (low < d.minDose) { low = d.minDose; capped = true; capNote = d.maxNote; }
      if (high < d.minDose) { high = d.minDose; }
    }
    return { low: round(low), high: round(high), same: low === high, capped, capNote };
  };

  const computeVolume = (d, mgDose, useAlt) => {
    const f = d.formulation;
    if (!f) return null;
    if (f.mlPerMl) {
      // e.g. lactulose dosed directly in ml/kg — no conversion needed
      return null;
    }
    const strength = useAlt && f.altMgPer5ml ? f.altMgPer5ml : f.mgPer5ml;
    if (!strength) return null;
    const mlPerMg = 5 / strength;
    return round(mgDose * mlPerMg);
  };

  const accent = group === "paeds" ? "#16a34a" : "#2563eb";

  return (
    <div style={{ fontFamily:"system-ui, -apple-system, sans-serif", background:"#eef2f7", minHeight:"100vh", paddingBottom:60 }}>
      {/* Header */}
      <div style={{ position:"sticky", top:0, zIndex:20, background:"#0a1628", padding:"12px 16px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
          <button onClick={onBack} style={{ background:"#142035", border:"1px solid #1e3050", color:"#8aaccc", borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:13, fontWeight:600, flexShrink:0 }}>← Back</button>
          <div style={{ fontWeight:700, color:"#fff", fontSize:15, display:"flex", alignItems:"center", gap:7 }}><Icon name="calc" size={17} color="#fff" />Dose Calculator</div>
        </div>

        {/* Weight input */}
        <div style={{ position:"relative", marginBottom:12 }}>
          <input
            value={weight} onChange={e => setWeight(e.target.value)}
            placeholder="Enter patient weight"
            inputMode="decimal" type="number"
            style={{ width:"100%", boxSizing:"border-box", background:"#142035", border:`1px solid ${validW ? accent : "#1e3050"}`, borderRadius:10, padding:"13px 46px 13px 16px", color:"#fff", fontSize:17, fontWeight:700, outline:"none" }}
          />
          <span style={{ position:"absolute", right:16, top:"50%", transform:"translateY(-50%)", color:"#6a86a8", fontSize:15, fontWeight:700, pointerEvents:"none" }}>kg</span>
        </div>

        {/* Group toggle */}
        <div style={{ display:"flex", gap:6, background:"#0f1b30", borderRadius:10, padding:4, marginBottom:12 }}>
          {[{id:"paeds",label:"Paediatric",icon:"child",c:"#16a34a"},{id:"adult",label:"Adult",icon:"adult",c:"#2563eb"}].map(t => (
            <button key={t.id} onClick={() => { setGroup(t.id); setSelId(null); }} style={{
              flex:1, padding:"9px", borderRadius:7, border:"none", cursor:"pointer",
              background: group===t.id ? t.c : "transparent", color: group===t.id ? "#fff" : "#6a86a8",
              fontWeight:700, fontSize:14, display:"flex", alignItems:"center", justifyContent:"center", gap:6,
            }}><Icon name={t.icon} size={16} color={group===t.id ? "#fff" : "#6a86a8"} />{t.label}</button>
          ))}
        </div>

        <div style={{ position:"relative" }}>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search drug..." inputMode="search"
            style={{ width:"100%", boxSizing:"border-box", background:"#142035", border:"1px solid #1e3050", borderRadius:10, padding:"10px 14px 10px 40px", color:"#fff", fontSize:14, outline:"none" }} />
          <span style={{ position:"absolute", left:13, top:"50%", transform:"translateY(-50%)", display:"flex", alignItems:"center" }}><Icon name="search" size={15} color="#4a6080" /></span>
        </div>
      </div>

      {!validW && (
        <div style={{ margin:"14px 12px 0", padding:"14px 16px", background:"#fffbeb", border:"1px solid #fbbf24", borderRadius:12, fontSize:13, color:"#78350f", lineHeight:1.6, textAlign:"center", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
          <Icon name="point" size={16} color="#b45309" /> Enter the patient's weight above to calculate doses
        </div>
      )}

      {q.toLowerCase().includes("pholcodine") && (
        <div style={{ margin:"14px 12px 0", padding:"14px 16px", background:"#fef2f2", border:"1px solid #fca5a5", borderRadius:12 }}>
          <div style={{ display:"flex", gap:8, alignItems:"flex-start" }}>
            <Icon name="warn" size={16} color="#dc2626" />
            <div>
              <div style={{ fontSize:13, fontWeight:800, color:"#991b1b", marginBottom:3 }}>Pholcodine — Not Available in Malaysia</div>
              <div style={{ fontSize:12.5, color:"#7f1d1d", lineHeight:1.6 }}>
                NPRA cancelled the registration of and recalled all pholcodine-containing products in March 2023, due to the risk of perioperative anaphylaxis with neuromuscular blocking agents. <b>Dextromethorphan</b> is the recommended local alternative — search for it above.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Drug list with computed doses */}
      <div style={{ padding:"12px 12px 0", display:"flex", flexDirection:"column", gap:8 }}>
        {list.map(d => {
          const r = compute(d);
          const cat = CAT[d.category] || CAT.other;
          const f = d.formulation;
          const useAlt = !!altStrength[d.id];
          const volLow = r && f ? computeVolume(d, r.low, useAlt) : null;
          const volHigh = r && f ? computeVolume(d, r.high, useAlt) : null;
          const activeStrength = f && (useAlt && f.altMgPer5ml ? f.altMgPer5ml : f.mgPer5ml);
          return (
            <div key={d.id} style={{ background:"#fff", borderRadius:12, padding:"14px", boxShadow:"0 1px 4px rgba(0,0,0,0.07)", borderLeft:`4px solid ${accent}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:10 }}>
                <div style={{ minWidth:0, flex:1 }}>
                  <div style={{ fontSize:15, fontWeight:700, color:"#0a1628" }}>{d.name}</div>
                  <div style={{ fontSize:12, color:"#64748b", marginTop:2 }}>{d.indication}</div>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  {r ? (
                    <>
                      <div style={{ fontSize:20, fontWeight:800, color:accent, lineHeight:1.1 }}>
                        {r.same ? `${r.low}` : `${r.low}–${r.high}`}
                        <span style={{ fontSize:12, fontWeight:700, color:"#94a3b8", marginLeft:3 }}>{d.unit}{d.perTime||""}</span>
                      </div>
                      {r.capped && <div style={{ fontSize:10, color:"#dc2626", fontWeight:700, marginTop:2 }}>⚠ capped</div>}
                    </>
                  ) : <div style={{ fontSize:13, color:"#cbd5e1" }}>— kg —</div>}
                </div>
              </div>

              {/* Formulation / volume block */}
              {f && r && (volLow !== null) && (
                <div style={{ marginTop:10, background:"#f0fdfa", border:"1px solid #5eead4", borderRadius:8, padding:"10px 12px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", gap:8 }}>
                    <div style={{ fontSize:10, fontWeight:800, color:"#0d9488", textTransform:"uppercase", letterSpacing:"0.05em" }}>
                      Give (at {activeStrength} mg/5ml)
                    </div>
                    {f.altMgPer5ml && (
                      <button onClick={() => setAltStrength(s => ({ ...s, [d.id]: !s[d.id] }))} style={{ fontSize:10, fontWeight:700, color:"#0d9488", background:"#ccfbf1", border:"none", borderRadius:6, padding:"3px 8px", cursor:"pointer" }}>
                        Use {useAlt ? f.mgPer5ml : f.altMgPer5ml} mg/5ml
                      </button>
                    )}
                  </div>
                  <div style={{ fontSize:19, fontWeight:800, color:"#0f766e", marginTop:4 }}>
                    {volLow === volHigh ? `${volLow} ml` : `${volLow}–${volHigh} ml`}
                  </div>
                </div>
              )}
              {f && f.mlPerMl && r && (
                <div style={{ marginTop:10, background:"#f0fdfa", border:"1px solid #5eead4", borderRadius:8, padding:"10px 12px" }}>
                  <div style={{ fontSize:10, fontWeight:800, color:"#0d9488", textTransform:"uppercase", letterSpacing:"0.05em" }}>Give</div>
                  <div style={{ fontSize:19, fontWeight:800, color:"#0f766e", marginTop:4 }}>
                    {r.same ? `${r.low} ml` : `${r.low}–${r.high} ml`}
                  </div>
                </div>
              )}

              {/* dose basis + route */}
              <div style={{ marginTop:10, paddingTop:10, borderTop:"1px solid #f1f5f9", fontSize:12, color:"#475569", lineHeight:1.6 }}>
                <div><b>Dose:</b> {d.type==="perkg" ? `${d.dosePerKg} ${d.unit}/kg` : `${d.doseLow}–${d.doseHigh} ${d.unit}/kg`}{d.perTime||""}</div>
                <div><b>Route:</b> {d.route}</div>
                {f && <div style={{ color:"#0d9488" }}><b>Formulation:</b> {f.label}</div>}
                {f && f.note && <div style={{ color:"#b45309" }}>ℹ {f.note}</div>}
                {d.maxNote && <div style={{ color:"#b45309" }}><b>Limit:</b> {d.maxNote}</div>}
                {d.maxRateNote && <div style={{ color:"#b45309" }}><b>Rate:</b> {d.maxRateNote}</div>}
                {d.note && <div style={{ color:"#0d9488" }}>ℹ {d.note}</div>}
                <div style={{ color:"#94a3b8", fontSize:11, marginTop:3 }}>Source: {d.source}</div>
              </div>
            </div>
          );
        })}
        {list.length === 0 && (
          <div style={{ textAlign:"center", padding:"40px 20px", color:"#94a3b8" }}>
            <div style={{ marginBottom:8, display:"flex", justifyContent:"center" }}><Icon name="search" size={26} color="#cbd5e1" /></div>
            <div style={{ fontSize:14 }}>No drug matching "{q}"</div>
          </div>
        )}
      </div>

      <PharmacyNote />

      <div style={{ margin:"12px 12px 0", padding:"14px 16px", background:"#fef2f2", border:"1px solid #fca5a5", borderRadius:12 }}>
        <div style={{ fontSize:11, fontWeight:800, color:"#dc2626", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:6, display:"flex", alignItems:"center", gap:6 }}><Icon name="warn" size={13} color="#dc2626" />Safety</div>
        <div style={{ fontSize:12.5, color:"#7f1d1d", lineHeight:1.7 }}>
          Calculated values are a guide only, based strictly on the uploaded ED protocols. <b>Always double-check every dose independently</b> and confirm against your institution's guideline and prescriber before administration. When unsure, call your local pharmacy.
        </div>
      </div>

      <div style={{ textAlign:"center", padding:"16px 16px 30px", fontSize:11, color:"#94a3b8" }}>
        Doses traceable to uploaded protocols · Not a substitute for clinical judgement
      </div>
    </div>
  );
}

// ─── PROTOCOL REGISTRY ────────────────────────────────────
const PROTOCOLS = {
  ed:        { label:"HSAJB — ED Infusions",        short:"ED Infusions",       data:()=>DRUGS,         color:"#2563eb", src:"Emergency & Trauma Dept, Hospital Sultanah Aminah JB", kind:"ed" },
  dilution:  { label:"JKN Selangor — Dilution",     short:"Dilution Protocol",  data:()=>DILUTION,      color:"#0d9488", src:"Bahagian Perkhidmatan Farmasi, JKN Selangor 2017", kind:"dilution" },
  bintuluA:  { label:"Bintulu ETD — Adult",         short:"Bintulu Adult",      data:()=>BINTULU_ADULT, color:"#ea580c", src:"Emergency & Trauma Dept, Hospital Bintulu", kind:"bintuluA" },
  bintuluP:  { label:"Bintulu ETD — Paediatric",    short:"Bintulu Paediatric", data:()=>BINTULU_PAEDS, color:"#16a34a", src:"Emergency & Trauma Dept, Hospital Bintulu", kind:"bintuluP" },
};

export default function App() {
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("all");
  const [selectedDrug, setSelectedDrug] = useState(null);
  const [showAbout, setShowAbout] = useState(false);
  const [source, setSource] = useState("ed");
  const [showPicker, setShowPicker] = useState(false);
  const [showCalc, setShowCalc] = useState(false);

  const switchSource = (s) => { setSource(s); setActiveCat("all"); setSearch(""); setSelectedDrug(null); setShowPicker(false); };

  const proto = PROTOCOLS[source];
  const dataset = proto.data();

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return dataset
      .filter(d => {
        const tags = d.tags || [];
        const sm = !q || d.name.toLowerCase().includes(q) || tags.some(t => t.toLowerCase().includes(q)) || (d.brand && d.brand.toLowerCase().includes(q));
        const cm = activeCat === "all" || d.category === activeCat;
        return sm && cm;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [search, activeCat, dataset]);

  const catCounts = useMemo(() => {
    const c = { all: dataset.length };
    dataset.forEach(d => { c[d.category] = (c[d.category] || 0) + 1; });
    return c;
  }, [dataset]);

  if (showAbout) return <About onBack={() => setShowAbout(false)} />;
  if (showCalc) return <Calculator onBack={() => setShowCalc(false)} />;
  if (selectedDrug) {
    const K = proto.kind;
    if (K === "ed")       return <Detail drug={selectedDrug} onBack={() => setSelectedDrug(null)} />;
    if (K === "dilution") return <DilutionDetail drug={selectedDrug} onBack={() => setSelectedDrug(null)} />;
    if (K === "bintuluA") return <BintuluAdultDetail drug={selectedDrug} onBack={() => setSelectedDrug(null)} />;
    if (K === "bintuluP") return <BintuluPaedsDetail drug={selectedDrug} onBack={() => setSelectedDrug(null)} />;
  }

  const presentCats = Object.entries(CAT).filter(([id]) => catCounts[id]);
  const accent = proto.color;

  // Quick-info line for list cards, per protocol
  const cardInfo = (drug) => {
    if (proto.kind === "ed") return drug.quickDose;
    if (proto.kind === "dilution") return drug.brand || `Diluent: ${drug.diluent}`;
    return drug.quickInfo || drug.strength || "";
  };

  return (
    <div style={S.app}>
      {/* Sticky Header */}
      <div style={{ ...S.header, position:"sticky", top:0, zIndex:10 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
          <div style={{ fontSize:21, fontWeight:800, color:"#fff", letterSpacing:"-0.02em" }}>IV Drug Handbook</div>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={() => setShowCalc(true)} title="Dose calculator" style={{ background:"rgba(37,99,235,0.2)", border:"1px solid rgba(37,99,235,0.4)", color:"#93c5fd", borderRadius:8, height:36, padding:"0 13px", cursor:"pointer", fontSize:13, fontWeight:700, display:"flex", alignItems:"center", gap:6, flexShrink:0 }}><Icon name="calc" size={15} color="#93c5fd" />Calc</button>
            <button onClick={() => setShowAbout(true)} title="About this app" style={{ background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)", color:"#8aaccc", borderRadius:8, width:36, height:36, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}><Icon name="info" size={18} color="#8aaccc" /></button>
          </div>
        </div>

        {/* Protocol Selector Button */}
        <button onClick={() => setShowPicker(true)} style={{
          width:"100%", boxSizing:"border-box", display:"flex", alignItems:"center", justifyContent:"space-between",
          background:"#0f1b30", border:`1px solid ${accent}55`, borderRadius:10, padding:"11px 14px", cursor:"pointer", marginBottom:12,
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, minWidth:0 }}>
            <span style={{ width:10, height:10, borderRadius:"50%", background:accent, flexShrink:0 }} />
            <div style={{ textAlign:"left", minWidth:0 }}>
              <div style={{ fontSize:10, color:"#6a86a8", fontWeight:600, textTransform:"uppercase", letterSpacing:"0.08em" }}>Protocol</div>
              <div style={{ fontSize:14, color:"#fff", fontWeight:700, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{proto.label}</div>
            </div>
          </div>
          <span style={{ color:"#6a86a8", fontSize:13, fontWeight:700, flexShrink:0, marginLeft:8 }}>Switch ▾</span>
        </button>

        <div style={S.searchWrap}>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search drug or indication..."
            inputMode="search" autoComplete="off"
            style={S.searchInput}
          />
          <span style={{ ...S.searchIcon, display:"flex", alignItems:"center" }}><Icon name="search" size={16} color="#4a6080" /></span>
          {search && <button onClick={() => setSearch("")} style={S.searchClear}>×</button>}
        </div>
        <div style={{ ...S.catBar, paddingLeft:0 }}>
          {[
            { id:"all", label:"All Drugs", color:accent },
            ...presentCats.map(([id, c]) => ({ id, label:c.label, color:c.c }))
          ].map(c => (
            <button key={c.id} onClick={() => setActiveCat(c.id)} style={S.catBtn(activeCat===c.id, c.color)}>
              {c.label} {catCounts[c.id] ? <span style={{ opacity:0.65, fontSize:10 }}>({catCounts[c.id]})</span> : ""}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div style={S.countBar}>
        {filtered.length} drug{filtered.length !== 1 ? "s" : ""}
        {search ? ` matching "${search}"` : ""}
        <span style={{ marginLeft:6, color:"#94a3b8" }}>· {proto.short}</span>
      </div>

      {/* Drug List */}
      <div style={S.list}>
        {filtered.length === 0 ? (
          <div style={{ textAlign:"center", padding:"48px 20px", color:"#94a3b8" }}>
            <div style={{ marginBottom:12, display:"flex", justifyContent:"center" }}><Icon name="search" size={30} color="#cbd5e1" /></div>
            <div style={{ fontWeight:600, fontSize:16 }}>No results for "{search}"</div>
            <div style={{ fontSize:13, marginTop:4, color:"#b0bec5" }}>Try a different drug name or switch protocol</div>
          </div>
        ) : filtered.map(drug => {
          const cat = CAT[drug.category] || CAT.other;
          return (
            <button key={drug.id} onClick={() => setSelectedDrug(drug)} style={S.card(cat.c)}>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={S.cardName}>
                  {drug.name}
                  {drug.isPaeds && <span style={S.paedsBadge}>PAEDS</span>}
                  {drug.ham && <span style={{ ...S.paedsBadge, background:"#fef2f2", color:"#dc2626", marginLeft:4 }}>⚠ HAM</span>}
                </div>
                <div style={S.cardDose}>{cardInfo(drug)}</div>
              </div>
              <span style={S.badge(cat.bg, cat.c)}>{cat.label.toUpperCase()}</span>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{ textAlign:"center", padding:"4px 16px 32px", fontSize:11, color:"#7090b0", lineHeight:1.8 }}>
        <span style={{ color:"#b0bec5" }}>Strictly a reference · Verify with prescriber &amp; local pharmacy</span>
      </div>

      {/* Protocol Picker Sheet */}
      {showPicker && (
        <div onClick={() => setShowPicker(false)} style={{ position:"fixed", inset:0, background:"rgba(4,10,20,0.6)", zIndex:100, display:"flex", alignItems:"flex-end", backdropFilter:"blur(2px)", WebkitBackdropFilter:"blur(2px)" }}>
          <div onClick={e => e.stopPropagation()} style={{ width:"100%", background:"#0a1628", borderTopLeftRadius:20, borderTopRightRadius:20, padding:"8px 12px 24px", maxHeight:"80vh", overflowY:"auto" }}>
            <div style={{ width:40, height:4, background:"#2a4060", borderRadius:2, margin:"8px auto 14px" }} />
            <div style={{ fontSize:12, color:"#6a86a8", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", padding:"0 6px 10px" }}>Choose Protocol</div>
            {Object.entries(PROTOCOLS).map(([id, p]) => {
              const active = source === id;
              const count = p.data().length;
              return (
                <button key={id} onClick={() => switchSource(id)} style={{
                  width:"100%", boxSizing:"border-box", textAlign:"left", cursor:"pointer",
                  background: active ? `${p.color}22` : "#0f1b30",
                  border: `1px solid ${active ? p.color : "#1e3050"}`,
                  borderRadius:12, padding:"14px", marginBottom:8, display:"flex", alignItems:"center", gap:12,
                }}>
                  <span style={{ width:12, height:12, borderRadius:"50%", background:p.color, flexShrink:0 }} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>{p.label}</div>
                    <div style={{ fontSize:12, color:"#6a86a8", marginTop:2, lineHeight:1.4 }}>{p.src}</div>
                    <div style={{ fontSize:11, color:p.color, fontWeight:700, marginTop:3 }}>{count} drugs</div>
                  </div>
                  {active && <span style={{ color:p.color, fontSize:18, flexShrink:0 }}>✓</span>}
                </button>
              );
            })}
            <div style={{ fontSize:11, color:"#4a6080", textAlign:"center", padding:"8px 12px 0", lineHeight:1.6 }}>
              Protocols differ by hospital. Always follow your own institution's current guideline and consult your local pharmacy when unsure.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

