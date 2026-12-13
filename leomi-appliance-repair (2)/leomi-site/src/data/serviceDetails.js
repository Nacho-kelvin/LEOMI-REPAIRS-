// Extra depth for each service page: symptom guide, what the technician checks, care habits,
// stop-using-it warnings, repair-or-replace advice and more FAQs.
// General, safe guidance only. No prices, guarantees, certifications or statistics are claimed.

const row = (symptom, causes, next) => ({ symptom, causes, next })

export const SERVICE_DETAILS = {
  'refrigerator-repair': {
    overviewStats: ['Fridge-freezers', 'Double-door models', 'Chest and upright freezers', 'Cooling, seals and thermostats'],
    symptoms: [
      row('Fridge is running but not cold', 'Thermostat fault, blocked airflow, dirty condenser coils, worn door seals or a cooling system problem.', 'Keep the doors closed, avoid adding warm food and send us the brand and model.'),
      row('Freezer is icing up', 'Door seal not closing, drain blockage or a defrost fault.', 'Check nothing is stopping the door from shutting. Do not chip the ice with sharp tools.'),
      row('Water pooling inside or under the fridge', 'Blocked defrost drain, cracked drain tray or a loose water line.', 'Move food to a cooler place if needed and wipe up water so nobody slips.'),
      row('Loud humming, clicking or rattling', 'Fan motor wear, a loose part, or the compressor struggling to start.', 'Note when the noise happens (start-up, constantly, or in cycles) and tell us.'),
      row('Fridge runs constantly and never switches off', 'Poor door seal, dirty coils, faulty thermostat or a door that is not fully closing.', 'Check the door closes firmly and that vents inside are not blocked by food.'),
      row('Fridge keeps tripping the power', 'Electrical fault in a component or the supply socket.', 'Unplug it and call us. Do not keep resetting the breaker.'),
    ],
    checks: [
      'Cooling performance in the fridge and freezer compartments',
      'Door seals and hinges for gaps or damage',
      'Thermostat and temperature controls',
      'Evaporator fan and condenser fan operation',
      'Defrost and drainage system',
      'Condenser coils for dust and blockage',
      'Compressor start-up and running behaviour',
    ],
    prepare: [
      'Note the brand, model and what the fridge is doing. A short video of the noise or a photo of the model sticker helps.',
      'Move some food to a cooler or another fridge if the fault is serious, and keep the doors shut.',
      'Clear a little space around the fridge so the technician can pull it out safely.',
      'Switch it off at the socket only if you see water near the plug or smell burning.',
    ],
    care: [
      'Leave a few centimetres of space behind and beside the fridge so warm air can escape.',
      'Wipe the door seals with a damp cloth now and then so they stay clean and flexible.',
      'Vacuum or brush dust off the condenser coils once or twice a year (unplug the fridge first).',
      'Do not overfill the compartments. Air needs to move around the food.',
      'Let hot food cool before putting it in, and check the door closes fully every time.',
      'Keep the temperature setting steady rather than changing it daily.',
    ],
    stopIf: [
      'You can smell burning or see smoke or scorch marks near the plug or the back of the fridge.',
      'There is water around the plug or the socket.',
      'The fridge gives you small electric shocks when you touch it.',
    ],
    repairOrReplace:
      'Most cooling faults on a well-kept fridge can be repaired. Replacement starts to make sense when the appliance is very old, when the cooling system itself has failed and the repair would cost close to a new unit, or when it has needed repeated repairs. We will give you an honest view after the diagnosis so you can compare the cost of repair against replacing it.',
    moreFaqs: [
      { q: 'How soon should I act if my fridge stops cooling?', a: 'As soon as you can. Food safety is the main concern, so keep the doors closed and contact us quickly. A fridge usually holds cold for only a few hours once it stops cooling, and a freezer for longer if the door stays shut.' },
      { q: 'Can a noisy fridge be repaired?', a: 'In many cases yes. Noise often comes from a fan or a loose part rather than a major fault. We identify the source first and tell you what fixing it involves.' },
      { q: 'Is it normal for the fridge to run all day?', a: 'Fridges cycle on and off. If yours runs without ever switching off, or the sides feel very hot, it is worth a check, since a dirty coil, weak seal or thermostat fault can cause this.' },
      { q: 'Do you advise on where to place a new fridge?', a: 'Yes. Ask us. In general it should stand level, away from direct heat such as the cooker, with room for air to flow around it.' },
    ],
  },

  'washing-machine-repair': {
    overviewStats: ['Front-load machines', 'Top-load machines', 'Washer-dryers', 'Drainage, bearings and controls'],
    symptoms: [
      row('Machine will not drain', 'Blocked pump filter, kinked or clogged drain hose, or a faulty drain pump.', 'Switch it off, do not open the door while water is inside, and tell us what the display shows.'),
      row('Water leaking from underneath', 'Worn door seal, loose hose connection, cracked pump housing or a faulty inlet valve.', 'Turn off the water supply to the machine and unplug it.'),
      row('Drum will not spin', 'Worn drive belt, motor or control fault, or an overloaded drum.', 'Take some clothes out, try a spin-only cycle once, and call us if it stays stuck.'),
      row('Very loud banging or grinding when spinning', 'Unbalanced load, loose counterweight, shock absorber wear or failing drum bearings.', 'Stop the cycle. Running it with failing bearings can make the damage worse.'),
      row('Machine will not start or fill with water', 'Door lock fault, blocked inlet filter, water supply problem or control board fault.', 'Check the tap is open and the door is fully closed, then contact us.'),
      row('Cycle stops midway or shows an error code', 'Sensor, pump, door lock or control board faults.', 'Photograph the display code and send it to us before the visit.'),
      row('Clothes come out still soaking wet', 'Slow draining, a spin fault or an overloaded drum.', 'Run a spin only with a lighter load, and tell us if it repeats.'),
    ],
    checks: [
      'Drain pump, filter and hoses for blockages and leaks',
      'Door seal and door lock operation',
      'Water inlet valves and supply connections',
      'Drum bearings and suspension (shock absorbers and springs)',
      'Drive belt or motor, depending on the model',
      'Control board, buttons and display',
      'Leak points and wiring condition',
    ],
    prepare: [
      'Note the brand, model, any error code and what happens during which part of the cycle.',
      'If the drum is full of water, tell us. Do not force the door open.',
      'Make sure there is clear access to the machine and to the water tap.',
      'Take photos of any leaks and of the area where the water is coming from.',
    ],
    care: [
      'Do not overload the drum. Leave room for the clothes to move.',
      'Check pockets before washing. Coins, pins and keys damage pumps and drums.',
      'Leave the door ajar after a wash so the drum and seal can dry out.',
      'Wipe the rubber seal around the door regularly to prevent mould and build-up.',
      'Clean the detergent drawer and the pump filter as the manual advises.',
      'Level the machine on its feet so it does not walk or bang while spinning.',
      'Use the right amount of detergent. Too much creates suds that strain the pump.',
    ],
    stopIf: [
      'Water is leaking near the plug, socket or any electrical part.',
      'You smell burning or see smoke from the machine.',
      'The machine trips the power every time you start it.',
    ],
    repairOrReplace:
      'Drain faults, door locks, seals, belts and many control faults are routine repairs and usually worth fixing. If the drum bearings or the main motor have failed on an older machine, the repair can be larger, so we explain the cost clearly and help you weigh it against buying new.',
    moreFaqs: [
      { q: 'Why does my machine smell bad?', a: 'A smell usually comes from detergent residue and moisture trapped in the seal, drawer or drain filter. Regular cleaning and leaving the door ajar after washing helps. If the smell stays, we can check the drainage.' },
      { q: 'Can I keep using a machine that shakes violently?', a: 'It is best not to. Heavy vibration can damage the machine and your floor. First check it is level and not overloaded. If it still shakes, stop using it and call us.' },
      { q: 'Do you repair washer-dryers?', a: 'Yes, many washer-dryers use the same drainage and drum parts as regular machines. Tell us the brand and model and describe the fault.' },
      { q: 'Does hard water affect my machine?', a: 'Scale can build up on heating parts and valves over time. Using a suitable descaler as the manual recommends helps, and we can advise on the right approach for your machine.' },
    ],
  },

  'air-conditioner-repair': {
    overviewStats: ['Split units', 'Window units', 'Servicing and deep cleaning', 'Gas level and leak checks'],
    symptoms: [
      row('Unit runs but does not cool well', 'Dirty filters or coils, low gas, a failing compressor or fan, or a room that is too hot for the unit.', 'Clean or rinse the filters (if the manual allows) and tell us the brand and unit type.'),
      row('Water dripping from the indoor unit', 'Blocked drain pipe, dirty coil or an unlevel unit.', 'Put a towel or tray under it and switch the unit off if the water reaches electrical parts.'),
      row('Ice forming on the indoor unit or pipes', 'Restricted airflow, dirty filter or low gas.', 'Switch to fan-only mode to let it melt, then call us rather than running it iced up.'),
      row('Strange smells when it starts', 'Dust and mould in the coil, filters or drain tray.', 'A professional clean usually fixes it. Switch it off if you smell burning.'),
      row('Loud rattling, buzzing or squealing', 'Loose panels, fan imbalance or motor bearings.', 'Note whether the noise is inside or outside, and when it happens.'),
      row('Outdoor unit not starting or tripping the breaker', 'Capacitor, fan motor, compressor or electrical fault.', 'Do not keep resetting the breaker. Switch the unit off and call us.'),
      row('Remote works but unit does not respond', 'Dead remote batteries, sensor fault or control board problem.', 'Replace the remote batteries first and check the unit still has power.'),
    ],
    checks: [
      'Cooling performance (air temperature in and out)',
      'Indoor filters, coil and drain line',
      'Outdoor unit, fan and condenser coil',
      'Gas level and signs of a leak',
      'Electrical connections, capacitor and breaker behaviour',
      'Remote, sensors and display',
      'Pipework, insulation and mounting',
    ],
    prepare: [
      'Tell us the brand, split or window type, and take a photo of both the indoor and outdoor units.',
      'Make sure we can reach the unit. Clear furniture away from the indoor unit if you can.',
      'For outdoor units on walls or balconies, let us know about access and height before the visit.',
      'Tell us how long since the last service, if you remember.',
    ],
    care: [
      'Clean or rinse the indoor filters regularly. How often depends on dust levels and use.',
      'Keep the area around the outdoor unit clear of plants, boxes and rubbish.',
      'Service the unit before the hot season rather than waiting for it to fail on the hottest day.',
      'Do not set the temperature far below the room temperature. It will not cool faster, it only runs longer.',
      'Keep doors and windows closed while the AC runs.',
      'Switch the unit to fan-only for a short time before turning it off if it has been running in humid conditions, so the coil can dry.',
    ],
    stopIf: [
      'You smell burning or see smoke from either unit.',
      'Water is dripping near sockets, wiring or the electrical panel.',
      'The breaker trips every time the unit starts.',
      'The outdoor unit is making a loud metallic noise.',
    ],
    repairOrReplace:
      'Many AC problems, such as dirty coils, blocked drains, faulty capacitors and gas leaks, are repairable. If a compressor has failed on an older unit, we will lay out the cost of repair against replacement so you can decide. For new units, contact us with the unit type and your location to see what we can arrange.',
    moreFaqs: [
      { q: 'Why is my electricity bill higher when the AC runs?', a: 'A dirty or struggling unit works longer to cool the same room, which uses more power. Regular cleaning and servicing helps it run efficiently.' },
      { q: 'Is it normal for the AC to drip outside?', a: 'Yes. Condensation draining outside is normal in many setups. Dripping inside the room is the problem to have checked.' },
      { q: 'Should I switch the AC off at night?', a: 'It is a comfort and cost choice. If you do run it overnight, use a reasonable temperature setting and keep the room closed.' },
      { q: 'What does a service include?', a: 'In general, a service covers cleaning filters and coils, checking the drain, inspecting the outdoor unit and checking cooling performance. We will explain exactly what is included for your unit when we book.' },
    ],
  },

  'microwave-repair': {
    overviewStats: ['Countertop microwaves', 'Combination microwave ovens', 'Door, switch and control faults', 'Safety-first testing'],
    symptoms: [
      row('Runs but food does not heat', 'Failed heating components inside the unit, or a fault in the high-voltage section.', 'Stop using it and call us. Do not open the casing.'),
      row('Sparking or arcing inside', 'Damaged waveguide cover, food splatter build-up or metal inside.', 'Switch it off, unplug it and remove any metal. If it sparks when empty, do not use it again.'),
      row('Door will not close or latch', 'Worn latch, broken hinge or damaged door catch.', 'Do not run the microwave with the door loose. Call us.'),
      row('Display is dead or buttons do not respond', 'Control board, keypad or power supply fault.', 'Check the socket with another device, then contact us.'),
      row('Turntable does not rotate', 'Worn turntable motor or coupler, or the roller ring is out of place.', 'Check the ring and glass plate are seated correctly. If they are, call us.'),
      row('Trips the power or fuse when started', 'Internal electrical fault.', 'Unplug it and call us. Do not keep trying.'),
      row('Loud humming but no heating', 'Failing high-voltage components.', 'Stop using it and call us.'),
    ],
    checks: [
      'Door latch, hinges and door switches',
      'Interlock and safety circuits',
      'Power supply and fuse',
      'Control board and keypad',
      'Turntable motor and coupler',
      'Inside cavity and waveguide cover condition',
      'Heating performance after repair',
    ],
    prepare: [
      'Tell us the brand, model and what the microwave does when you press start.',
      'Take out any food and the plates before the visit.',
      'Keep the microwave unplugged if it has been sparking or has a damaged door.',
      'Have the power socket and the area around the microwave accessible.',
    ],
    care: [
      'Never run a microwave empty. It can damage the unit.',
      'Wipe up food splatters inside after use so they do not burn and cause sparks.',
      'Use only microwave-safe containers. Never put metal or foil in unless the manual says it is safe.',
      'Keep the door seal and hinges clean so the door closes firmly.',
      'Cover food loosely to prevent splatter, and let it stand after heating.',
      'Do not lean on or hang things from the door.',
    ],
    stopIf: [
      'The door is damaged, bent or does not close firmly.',
      'You see sparks when the microwave is empty.',
      'You smell burning or see smoke.',
      'The casing is hot to touch or visibly damaged.',
    ],
    repairOrReplace:
      'Microwaves are often inexpensive to replace, so the decision depends on the fault. A door switch or turntable fault can be worth repairing, while failures in the high-voltage section on a basic model may be better replaced. We will tell you honestly which is the better option for your budget.',
    moreFaqs: [
      { q: 'Can I open a microwave to check it myself?', a: 'No. Microwaves contain high-voltage parts that can hold a charge even when unplugged. Always leave internal work to a technician.' },
      { q: 'Why does the microwave spark with certain dishes?', a: 'Metal-trimmed dishes, foil or food that contains a lot of minerals in a concentrated spot can cause arcing. If it sparks when empty, the cavity or waveguide cover may be damaged.' },
      { q: 'Is it safe to use a microwave with a cracked window?', a: 'A cracked or damaged door is a safety concern. Stop using the microwave and have it checked.' },
    ],
  },

  'oven-cooktop-repair': {
    overviewStats: ['Gas ovens and cooktops', 'Electric ovens and cooktops', 'Ignition and burner faults', 'Thermostat and element checks'],
    symptoms: [
      row('Oven not heating at all', 'Failed heating element (electric), ignition fault (gas), faulty thermostat or a control fault.', 'Check the power or gas supply is on, then call us. For gas, do not keep trying to light it.'),
      row('Oven heats unevenly', 'Weak element, thermostat out of calibration, fan fault or worn door seal.', 'Avoid opening the door often during cooking and note which side runs hot or cold.'),
      row('Burner will not light', 'Clogged burner ports, a worn ignitor, a wet or dirty spark gap or a gas supply issue.', 'Make sure the burner is dry and clean. If you smell gas, stop and follow the safety note.'),
      row('Burner flame is weak, yellow or uneven', 'Blocked burner ports, a poorly seated burner cap or a gas pressure problem.', 'Clean the ports with a soft brush. Call us if the flame stays yellow.'),
      row('Temperature does not match the dial', 'Thermostat fault or sensor fault.', 'Try an oven thermometer to see the real temperature and tell us the difference.'),
      row('Knobs or controls are loose, stuck or dead', 'Worn knob shafts, switch faults or control board issues.', 'Do not force the knobs. Call us.'),
      row('Door will not close properly or the seal is damaged', 'Bent hinge, worn seal or warped door.', 'Heat loss makes the oven work harder. Have it checked.'),
    ],
    checks: [
      'Ignition and burner operation on gas appliances',
      'Heating elements on electric appliances',
      'Thermostat and temperature accuracy',
      'Control knobs, timers and display',
      'Door seal, hinges and glass',
      'Gas connection and hose condition (visual safety check)',
      'Fan and ventilation parts where fitted',
    ],
    prepare: [
      'Tell us the brand, whether the appliance is gas or electric, and which part is faulty (a particular burner, the oven or the grill).',
      'Clear the cooktop and the oven of trays and pots before the visit.',
      'If it is gas, make sure we can reach the cylinder or the gas supply valve.',
      'Let the appliance cool completely before we arrive.',
    ],
    care: [
      'Wipe up spills once the surface has cooled so they do not bake on and block burner ports.',
      'Clean burner caps and ports regularly with a soft brush, not a pin or a sharp tool.',
      'Check the gas hose from time to time for cracks or damage, and replace it if worn.',
      'Keep ventilation clear around gas appliances.',
      'Do not use an oven or cooktop to heat a room.',
      'Let the oven preheat fully before baking, and do not open the door repeatedly.',
    ],
    stopIf: [
      'You smell gas. Turn off the supply, open windows, avoid switches and flames, leave the area and call your gas supplier.',
      'The burner flame is yellow and producing soot.',
      'The appliance gives off smoke, sparks or a burning smell that is not from food.',
      'The gas hose looks cracked, loose or damaged.',
    ],
    repairOrReplace:
      'Ignition faults, burner problems, thermostats, seals and elements are common repairs that usually make sense. If the body of the oven or cooktop is badly damaged or the appliance is very old and parts are hard to find, we will explain the options so you can decide whether to repair or replace.',
    moreFaqs: [
      { q: 'How do I know if my cooktop has a gas leak?', a: 'The most obvious sign is the smell of gas. If you notice it, do not light anything or switch anything on or off. Turn off the gas at the cylinder or main valve, ventilate, leave the area and call your gas supplier or emergency services.' },
      { q: 'Why is my gas flame yellow instead of blue?', a: 'A yellow, sooty flame can come from blocked burner ports, an air mixture problem or a poor seal on the burner cap. It is worth having checked, since a yellow flame can mean poor combustion.' },
      { q: 'Can you repair the grill part of the oven?', a: 'Yes, tell us which part of the appliance is faulty (oven, grill or cooktop) so we can plan the visit properly.' },
      { q: 'How often should I clean my oven?', a: 'Regular wiping helps, plus a deeper clean when grease builds up. A clean oven heats more evenly and is safer to use.' },
    ],
  },
}
