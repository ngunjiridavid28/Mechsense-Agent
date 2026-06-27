import { SampleCase } from '../types';

export const SAMPLE_CASES: SampleCase[] = [
  {
    id: 'case-posho-mill',
    title: 'Posho Mill (Grain Grinder) Excessive Vibration & Metal Grinding Noise',
    machineCategory: 'Commercial Posho Mill / Hammer Mill',
    industryLocation: 'Thika Industrial Area / Maize Milling Workshop',
    symptoms: 'Machine started vibrating heavily under normal maize load. Fine metal shavings noticed near output chute. Motor drawing higher amps than usual.',
    audioDescription: 'High-pitched screeching followed by rhythmic clunking (approx 15 Hz) whenever grain hopper is opened.',
    environment: 'High dust environment, 10 hours daily continuous grinding, voltage fluctuations from local grid.',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    imageMimeType: 'image/jpeg',
    precomputedReport: {
      agent: 'MechSense Agent',
      id: 'REP-KE-8492',
      timestamp: new Date().toISOString(),
      machine_category: 'Commercial Posho Mill / Hammer Mill',
      environment_context: 'High dust environment, continuous heavy load',
      user_symptoms: 'Heavy vibration under load, metal shavings near chute, motor high amp draw.',
      image_urls: ['https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80'],
      observations: {
        machine_type: 'Belt-driven Commercial Hammer Mill (Posho Mill)',
        visible_facts: [
          'External drive pulley shows slight axial misalignment',
          'Heavy fine dust accumulation around main pillow-block bearing housing',
          'Traces of dry iron oxide (rust) near shaft seal collar'
        ],
        audio_facts: [
          'High-pitched metallic screeching indicative of lack of lubrication',
          'Rhythmic 15 Hz clunking matching main shaft rotational frequency'
        ]
      },
      system_identified: 'Main Rotor & Pillow-Block Bearing Assembly (Drive Train)',
      possible_faults: [
        { fault: 'Seized / Catastrophic failure of Drive-side Pillow Block Bearing (SKF/NTN 6208 series)', probability: 0.78 },
        { fault: 'Broken or severely unbalanced internal hammer mill beaters/blades', probability: 0.15 },
        { fault: 'Loose V-belt drive tension causing slippage and harmonic resonance', probability: 0.07 }
      ],
      final_diagnosis: {
        fault: 'Drive-side Pillow Block Bearing Seizure & Cage Fragmentation',
        confidence: 0.86
      },
      repair_steps: [
        'Perform complete electrical Lockout/Tagout (LOTO) at main breaker before touching equipment.',
        'Loosen motor slide rails and remove the double V-belt drive belts.',
        'Inspect belt condition for glazing or fraying; discard if heat-cracked.',
        'Unbolt bearing housing caps on both drive and non-drive sides.',
        'Use a mechanical gear puller to extract worn pillow block bearings; DO NOT hammer shaft ends directly.',
        'Clean shaft journals thoroughly with emery cloth and degreaser; check shaft runout with dial indicator.',
        'Press fit new sealed high-temperature industrial bearings (recommended C3 clearance for dusty milling).',
        'Realign drive and driven pulleys using a straightedge or laser alignment tool before re-tensioning belts.',
        'Grease with high-load lithium complex grease (NLGI Grade 2).'
      ],
      safety_warning: 'CRITICAL HAZARD: Fine maize dust is highly explosive. Ensure zero sparking during extraction and verify positive grounding of machine frame after repair.'
    }
  },
  {
    id: 'case-water-pump',
    title: 'Centrifugal Irrigation Water Pump Severe Cavitation & Flow Drop',
    machineCategory: 'Centrifugal Water Pump (Agricultural / Municipal)',
    industryLocation: 'Naivasha Agricultural Farm Pumping Station',
    symptoms: 'Water discharge pressure dropped by 60%. Pump casing feels extremely hot to touch within 5 minutes of startup. Slight water leaking from packing seal.',
    audioDescription: 'Loud popping and crackling sound resembling marbles rattling inside the iron casing.',
    environment: 'Pumping river water containing silt and sand, 15m suction head, ambient solar heat.',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    imageMimeType: 'image/jpeg',
    precomputedReport: {
      agent: 'MechSense Agent',
      id: 'REP-KE-3921',
      timestamp: new Date().toISOString(),
      machine_category: 'Centrifugal Water Pump',
      environment_context: 'River silt water, high suction head',
      user_symptoms: 'Pressure drop 60%, casing overheating rapidly, gland seal leaking.',
      image_urls: ['https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80'],
      observations: {
        machine_type: 'Horizontal End-Suction Centrifugal Pump',
        visible_facts: [
          'Suction line foot valve strainer exhibits partial organic debris clogging',
          'Water weepage around mechanical gland packing box',
          'Paint discoloration (blistering) on volute casing due to thermal stress'
        ],
        audio_facts: [
          'Distinct gravel/marble rattling noise characteristic of imploding vapor bubbles (cavitation)',
          'High frequency hydraulic turbulence hum'
        ]
      },
      system_identified: 'Hydraulic Suction & Impeller Volute Chamber',
      possible_faults: [
        { fault: 'Severe Suction Cavitation due to restricted Net Positive Suction Head Available (NPSHa)', probability: 0.82 },
        { fault: 'Impeller vane erosion / breakage from abrasive river sand', probability: 0.12 },
        { fault: 'Air ingress through degraded suction pipe flanges or packing gland', probability: 0.06 }
      ],
      final_diagnosis: {
        fault: 'Suction Starvation Cavitation & Impeller Pitting',
        confidence: 0.91
      },
      repair_steps: [
        'Shut down pump immediately to prevent complete destruction of bronze impeller.',
        'Isolate suction and discharge gate valves.',
        'Extract and inspect river foot-valve strainer; remove submerged plastic bags, silt, and algae.',
        'Verify suction pipe diameter is at least one nominal size larger than pump suction flange.',
        'Open pump front inspection cover; examine impeller eye and vanes for honeycomb pitting.',
        'If impeller diameter is eroded beyond 10% tolerance, replace impeller and wear rings.',
        'Adjust or repack gland packing ring to allow 10-15 drops per minute cooling lubrication.'
      ],
      safety_warning: 'THERMAL & PRESSURE BURN HAZARD: Casing contains boiling water under pressure. Allow unit to cool below 40°C before loosening casing drain plugs.'
    }
  },
  {
    id: 'case-generator',
    title: '50kVA Standby Diesel Generator Belt Squeal & Alternator Overheat',
    machineCategory: 'Industrial Diesel Generator (Perkins / Cummins engine)',
    industryLocation: 'Mombasa Road Manufacturing Plant Backup Power',
    symptoms: 'AC voltage fluctuating between 210V and 245V under steady workshop load. Strong smell of burnt rubber near radiator fan cover.',
    audioDescription: 'Loud high-frequency squealing upon engine load step-up, accompanied by irregular governor surging.',
    environment: 'Hot generator room with restricted exhaust ventilation, frequent daily grid outages.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    imageMimeType: 'image/jpeg',
    precomputedReport: {
      agent: 'MechSense Agent',
      id: 'REP-KE-6104',
      timestamp: new Date().toISOString(),
      machine_category: 'Industrial Diesel Generator',
      environment_context: 'Enclosed hot room, frequent load cycling',
      user_symptoms: 'Voltage instability 210-245V, burnt rubber smell, governor surging.',
      image_urls: ['https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'],
      observations: {
        machine_type: 'Radiator-cooled Turbocharged Diesel Generator Set',
        visible_facts: [
          'Black rubber dust deposited across radiator shroud and alternator front housing',
          'Serpentine fan/alternator belt shows glazed sidewalls and micro-cracks in ribs',
          'Automatic Voltage Regulator (AVR) heat sink fins coated in oily dust'
        ],
        audio_facts: [
          'Acute friction squeal under transient electrical load',
          'Engine speed hunting (surging ±150 RPM)'
        ]
      },
      system_identified: 'Engine Accessory Drive Belt & Alternator Excitation Loop',
      possible_faults: [
        { fault: 'Glazed accessory drive belt slipping on alternator pulley under magnetic load', probability: 0.85 },
        { fault: 'Failing alternator rotor bearing creating mechanical drag', probability: 0.10 },
        { fault: 'Restricted radiator airflow causing ambient compartment thermal trip', probability: 0.05 }
      ],
      final_diagnosis: {
        fault: 'Alternator Drive Belt Slippage & AVR Thermal Throttling',
        confidence: 0.89
      },
      repair_steps: [
        'Switch ATS (Automatic Transfer Switch) to Manual Off and disconnect battery negative terminal.',
        'Inspect belt tensioner spring arm for binding or fatigue.',
        'Remove worn serpentine belt; clean rubber residue from pulley grooves with brass wire brush.',
        'Check alternator pulley bearing smoothness by spinning manually.',
        'Install new OEM-rated EPDM ribbed drive belt and set tension to specification.',
        'Blow out dust from AVR enclosure and alternator stator windings using dry compressed air (max 30 PSI).'
      ],
      safety_warning: 'ELECTRICAL LETHAL HAZARD: Alternator terminals carry lethal 415V 3-phase power. Ensure capacitor discharge before opening alternator terminal box.'
    }
  },
  {
    id: 'case-hydraulic-press',
    title: 'Hydraulic Stamping Press Sluggish Return & Oil Foaming',
    machineCategory: 'Hydraulic Power Press / Workshop Bender',
    industryLocation: 'Nairobi Industrial Area Sheet Metal Works',
    symptoms: 'Ram cylinder hesitates during upward retraction stroke. Reservoir level sight glass shows milky, foamy hydraulic fluid. Hydraulic pump whining.',
    audioDescription: 'High pitched hydraulic cavitation whine from vane pump combined with jerky stick-slip cylinder groan.',
    environment: 'Unheated workshop, using recycled / generic hydraulic oil Grade 68.',
    imageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
    imageMimeType: 'image/jpeg',
    precomputedReport: {
      agent: 'MechSense Agent',
      id: 'REP-KE-1945',
      timestamp: new Date().toISOString(),
      machine_category: 'Hydraulic Power Press',
      environment_context: 'Recycled fluid usage, unheated dusty shop',
      user_symptoms: 'Sluggish cylinder return, foamy milky reservoir oil, pump whine.',
      image_urls: ['https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80'],
      observations: {
        machine_type: 'Vertical Hydraulic Ram Press with Power Unit',
        visible_facts: [
          'Hydraulic oil in sight glass is opaque milky yellow with entrained air bubbles',
          'Suction hose clamp on pump inlet manifold is damp with oil weep',
          'Cylinder chrome rod shows minor scoring near wiper seal'
        ],
        audio_facts: [
          'Distinct hydraulic pump aeration whine',
          'Stick-slip shudder during ram retraction'
        ]
      },
      system_identified: 'Hydraulic Fluid Power Delivery & Suction Circuit',
      possible_faults: [
        { fault: 'Severe Pump Aeration & Water Contamination of Hydraulic Fluid (Emulsification)', probability: 0.88 },
        { fault: 'Worn internal cylinder directional control spool valve sticking', probability: 0.08 },
        { fault: 'Blocked reservoir return line filter creating backpressure', probability: 0.04 }
      ],
      final_diagnosis: {
        fault: 'Hydraulic Fluid Emulsification & Suction Line Air Ingress',
        confidence: 0.93
      },
      repair_steps: [
        'Lower hydraulic ram completely to bottom dead center to relieve accumulator and cylinder pressure.',
        'Drain milky contaminated hydraulic fluid from reservoir completely.',
        'Remove reservoir clean-out door; swab out sludge and inspect internal suction strainer.',
        'Replace suction line O-rings and tighten all inlet manifold flange bolts to stop air suction.',
        'Flush system with 10 liters of flushing oil; cycle cylinders 5 times without load.',
        'Drain flush oil and refill with fresh certified ISO VG 46 or VG 68 anti-wear hydraulic oil.',
        'Bleed trapped air from highest cylinder bleed screws.'
      ],
      safety_warning: 'HIGH PRESSURE INJECTION HAZARD: Pinhole leaks of 2000+ PSI hydraulic oil can penetrate human skin causing severe necrosis. Never use hands or rags to check for leaks; use cardboard.'
    }
  }
];
