export type Study = {
  role: string; timeline: string; context: string; problem: string;
  process: { title: string; body: string }[];
  decisions: { title: string; why: string }[];
  outcomes: string[]; reflection: string; note?: string;
};
export type StudyFr = Partial<Study>;
export type Cover = { bg: string; ink: "light" | "dark"; src?: string; aspect?: number; variant?: "brand" | "photo" | "video"; focus?: string; mark?: string };
export type Project = {
  slug: string; title: string; tags: string[]; year: string; oneLiner: string; contribution: string; coverLabel: string; cover?: Cover; site?: {url:string;label:string}; repo?: string; award?: string; study: Study; fr?: {title?:string; oneLiner?:string; contribution?:string; tags?:string[]; study?:StudyFr};
};

const cadStudy = (title: string, context: string, process: {title:string;body:string}[]): Study => ({
  role: "Mechanical CAD Project", timeline: "2026 · CAD Desk", context,
  problem: "Translate mechanical geometry into accurate, structured CAD models suitable for design review and engineering documentation.",
  process,
  decisions: [
    { title: "Model with design intent", why: "Use sketches, constraints and feature-based modeling so dimensions can be revised without rebuilding the entire part." },
    { title: "Think beyond the part", why: "Where applicable, consider how individual components fit into assemblies and how the model connects to manufacturing and drawings." },
  ],
  outcomes: ["Hands-on CAD modeling practice", "Improved understanding of assemblies and drafting", "Stronger mechanical-design workflow"],
  reflection: "Every model is an opportunity to improve accuracy, structure and design thinking."
});

export const PROJECTS: Project[] = [
  { slug:"petg-filament", title:"Low-Cost FDM Filament from PET Bottles", tags:["Additive Manufacturing","PET","FDM","Sustainability"], year:"2026", oneLiner:"A mechanical engineering project exploring a low-cost process for producing FDM filament from waste PET bottles.", contribution:"Developed and studied the mechanical process behind shredding, melting and extrusion of recycled PET into usable 3D-printer filament.", coverLabel:"PET → FDM FILAMENT",
cover:{
  bg:"#0B0B0E",
  ink:"light",
  src:"/images/projects/petg-filament.mp4",
  variant:"video",
  mark:"PET → 3D"
}, study:{role:"B.Tech Mechanical Engineering Project",timeline:"2026 · JNTUA College of Engineering, Pulivendula",context:"The project report is titled Development of Low Cost FDM Filament Production System from PET Bottles and was completed as part of the B.Tech Mechanical Engineering programme.",problem:"Explore a practical, lower-cost approach to converting waste PET bottles into filament for fused deposition modelling.",process:[{title:"Prepare the material",body:"Study the handling and preparation of waste PET bottles before conversion into filament feedstock."},{title:"Process the polymer",body:"Apply shredding, melting and extrusion stages to transform PET material into continuous filament."},{title:"Evaluate the output",body:"Focus on producing usable filament for additive-manufacturing applications while considering recycling and cost."}],decisions:[{title:"Design around available waste material",why:"Using PET bottles makes the project directly connected to recycling and accessible material sources."},{title:"Combine process stages",why:"The project links material preparation and extrusion into a practical production workflow."}],outcomes:["Developed a low-cost FDM filament production concept","Connected recycling with additive manufacturing","Built practical understanding of material-processing systems"],reflection:"The project showed how mechanical design can connect sustainability, manufacturing and additive manufacturing in one system."}},
 { 
  slug:"crankshaft-solidworks",
  title:"Crankshaft — SolidWorks Model",
  tags:["SolidWorks","Part Modeling","Mechanical CAD"],
  year:"2026",
  oneLiner:"A detailed crankshaft modeling exercise developed during mechanical CAD training.",
  contribution:"Created a parametric crankshaft model while practicing sketches, features, dimensions and mechanical geometry.",

  coverLabel:"CRANKSHAFT · SOLIDWORKS",
  cover:{
    bg:"#E9F2FC",
    ink:"dark",
    mark:"TEST IMAGE",
    src:"/images/projects/crankshaft-solidworks.png",
    variant:"photo"
  },

  study:cadStudy(
    "Crankshaft",
    "A mechanical CAD practice model created as part of CAD Desk training.",
    [
      {
        title:"Build the geometry",
        body:"Break the crankshaft into logical geometric features and construct the model through constrained sketches and solid features."
      },
      {
        title:"Refine the form",
        body:"Apply dimensions and feature relationships to keep the model consistent and editable."
      },
      {
        title:"Prepare for documentation",
        body:"Use the completed model as the basis for engineering-drawing and drafting practice."
      }
    ]
  )
 }, 
  { slug:"crankshaft-catia", title:"Crankshaft — CATIA V5", tags:["CATIA V5","Part Design","CAD"], year:"2026", oneLiner:"A CATIA V5 crankshaft exercise focused on feature-based mechanical modeling.", contribution:"Practiced CATIA V5 sketching and part-modeling workflows on a mechanical component.", coverLabel:"CRANKSHAFT · CATIA V5", cover:{bg:"#F0EBFD",ink:"dark",mark:"CATIA V5"}, study:cadStudy("Crankshaft CATIA V5", "A CATIA V5 mechanical modeling exercise from the supplied CAD project collection.",[ {title:"Sketch the section",body:"Create the initial constrained geometry needed to establish the component form."},{title:"Build the part",body:"Develop the crankshaft using feature-based solid modeling tools in CATIA V5."},{title:"Review the model",body:"Check geometry and dimensions as part of the CAD learning workflow."}])},
  { slug:"cad-assembly", title:"Mechanical Assembly Practice", tags:["Assembly","SolidWorks","CAD"], year:"2026", oneLiner:"Assembly-focused CAD practice developed during mechanical design training.", contribution:"Applied assembly concepts to understand how individual modeled components are positioned and related in a larger mechanism.", coverLabel:"MECHANICAL ASSEMBLY", cover:{bg:"#111111",ink:"light",mark:"ASSEMBLY", src:"/images/projects/cad-assembly.png",variant:"photo"}, study:cadStudy("Assembly Practice", "Assembly modeling is included in the supplied CAD Desk project collection.",[ {title:"Prepare components",body:"Use individual component models as the building blocks of the assembly."},{title:"Define relationships",body:"Apply assembly constraints and positioning logic to bring components together."},{title:"Review the mechanism",body:"Inspect fit, placement and overall assembly structure."}])},
  { slug:"cad-components", title:"CAD Component Modeling Collection", tags:["CAD Desk","Drafting","SolidWorks","CATIA"], year:"2026", oneLiner:"A collection of mechanical CAD exercises including tank, butterfly and drafting models.", contribution:"Built a broader modeling portfolio through repeated practice across parts, assemblies and engineering drawings.", coverLabel:"CAD COMPONENTS", cover:{bg:"#FFFFFF",ink:"dark",mark:"CAD",src:"/images/projects/cad-components.png",variant:"photo"}, study:cadStudy("CAD Component Collection", "The supplied project archive includes tank, butterfly, assembly and drafting files created during CAD learning.",[ {title:"Explore different geometries",body:"Practice modeling components with different shapes, features and construction strategies."},{title:"Draft and document",body:"Extend CAD models into drafting exercises to strengthen engineering-documentation skills."},{title:"Repeat and improve",body:"Use multiple components to build speed, accuracy and confidence in CAD workflows."}])},

  {
    slug:"automotive-engine-mount-bracket-study",
    title:"Automotive Engine Mount Bracket — Design Study",
    tags:["Automotive Design","CATIA V5","GD&T Practice","FEA Study"],
    year:"2026",
    oneLiner:"A self-directed automotive component design brief focused on load paths, stiffness, packaging and manufacturability.",
    contribution:"Planned engineering workflow: define mounting constraints and load cases, build a parametric bracket model, prepare a drawing with datum references, and outline structural validation. This is a portfolio design study, not an industry-tested component.",
    coverLabel:"ENGINE MOUNT · DESIGN STUDY",
    cover:{bg:"#17232D",ink:"light",mark:"MOUNTING BRACKET"},
    study:{
      role:"Self-directed Automotive Design Study",
      timeline:"2026 · Portfolio learning activity",
      context:"Explore how a mechanical designer approaches an engine mounting bracket from requirements through CAD definition and validation planning.",
      problem:"Create a bracket concept that can carry defined service loads while respecting mounting interfaces, available package space, stiffness needs and manufacturing constraints.",
      process:[
        {title:"Define requirements",body:"Record mounting points, package envelope, assumed load directions, boundary conditions and clearance requirements. Mark all assumed values clearly until verified against a real specification."},
        {title:"Build the CAD concept",body:"Create a parametric CATIA V5 model with constrained sketches, mounting holes, formed geometry and reinforcement features. Keep key dimensions editable."},
        {title:"Prepare engineering definition",body:"Create orthographic and section views, identify functional datums, and practise applying position, flatness and perpendicularity controls where function requires them."},
        {title:"Plan validation",body:"Set up a proposed FEA workflow: material definition, mesh refinement, realistic constraints, load cases and review of stress and displacement. Validate assumptions before drawing conclusions."}
      ],
      decisions:[
        {title:"Design from interfaces first",why:"Mounting locations and packaging envelope govern whether the component can be assembled in the vehicle."},
        {title:"Use ribs only where justified",why:"Reinforcement should follow the load path and be evaluated for mass, stiffness and manufacturability."}
      ],
      outcomes:["Documented an automotive design workflow","Defined a CAD and drawing practice brief","Created a validation checklist for a future model and FEA exercise"],
      reflection:"The next step is to complete the CATIA model, calculate realistic load cases from a verified source, and compare analysis results against an appropriate design criterion.",
      note:"Design study / learning activity. Not a production-approved or physically tested component."
    }
  },
  {
    slug:"gearbox-housing-dfm-study",
    title:"Gearbox Housing — CAD & DFM Study",
    tags:["Mechanical Design","Housing Design","DFM/DFA","Engineering Drawing"],
    year:"2026",
    oneLiner:"A self-directed gearbox housing study covering component layout, assembly access, wall thickness and manufacturing considerations.",
    contribution:"Outlined a design workflow for a split housing, bearing seats, fastener interfaces, sealing faces and drawing definition. No production validation is claimed.",
    coverLabel:"GEARBOX HOUSING · DESIGN STUDY",
    cover:{bg:"#252525",ink:"light",mark:"GEARBOX"},
    study:{
      role:"Self-directed Mechanical Design Study",
      timeline:"2026 · Portfolio learning activity",
      context:"Practise how a designer develops a mechanical enclosure that supports rotating components and can be assembled, inspected and manufactured.",
      problem:"Develop a gearbox housing concept that locates shafts and bearings, provides a joint between housing halves, supports sealing and allows practical assembly and maintenance.",
      process:[
        {title:"Map functional interfaces",body:"Identify shaft axes, bearing locations, fastener positions, sealing surfaces and service access requirements before creating detailed geometry."},
        {title:"Create housing geometry",body:"Plan a split housing with suitable wall sections, ribs, bosses and bearing-seat features using parametric CAD methods."},
        {title:"Review manufacturability",body:"Compare likely casting and machining requirements, draft direction, machining access, parting line and material allowance. Confirm the process before finalizing dimensions."},
        {title:"Document fits and tolerances",body:"Prepare a drawing plan for bearing seats, shaft alignment, joint faces and fastener interfaces. Assign fits and geometric controls only after functional requirements are established."}
      ],
      decisions:[
        {title:"Separate cast and machined features",why:"The concept should distinguish near-net-shape geometry from surfaces that require precision machining."},
        {title:"Design for assembly",why:"A clear split line, accessible fasteners and repeatable locating features make inspection and maintenance easier."}
      ],
      outcomes:["Created a structured gearbox-housing design brief","Identified critical interfaces and manufacturing questions","Prepared a drawing and tolerance-planning checklist"],
      reflection:"A complete next iteration should include a dimensioned CAD assembly, bearing-fit selection from standards and a manufacturing review.",
      note:"Design study / learning activity. Dimensions and manufacturing choices require engineering validation."
    }
  },
  {
    slug:"injection-moulded-automotive-trim-study",
    title:"Automotive Plastic Trim — Design for Injection Moulding",
    tags:["Automotive Plastics","DFM","Injection Moulding","CATIA V5"],
    year:"2026",
    oneLiner:"A design-for-manufacture study of an automotive interior trim component, focused on draft, wall consistency, ribs and mould release.",
    contribution:"Prepared a practical review checklist for plastic-part geometry and moulding risks. This is a learning case study, not a validated mould design.",
    coverLabel:"PLASTIC TRIM · DFM STUDY",
    cover:{bg:"#DCE5E8",ink:"dark",mark:"INJECTION MOULDING"},
    study:{
      role:"Self-directed Automotive Plastics Study",
      timeline:"2026 · Portfolio learning activity",
      context:"Understand the early design checks used when developing a plastic automotive trim part for injection moulding.",
      problem:"Explore how wall thickness, ribs, bosses, draft and parting-line decisions affect mouldability, appearance, strength and dimensional stability.",
      process:[
        {title:"Define the part function",body:"Record visible surfaces, attachment points, neighbouring components, packaging limits and expected service environment."},
        {title:"Review geometry",body:"Check for reasonably uniform nominal wall thickness, suitable transitions, rib proportions, boss support and adequate draft based on the selected material and tool direction."},
        {title:"Identify moulding risks",body:"Review potential sink marks, weld lines, air traps, warpage, undercuts and ejection challenges. Treat these as risks to investigate, not defects proven by simulation."},
        {title:"Prepare design feedback",body:"Create annotated CAD views and a DFM checklist for discussion with tooling and manufacturing engineers."}
      ],
      decisions:[
        {title:"Protect visible surfaces",why:"Gate location, ribs and bosses should be considered with appearance requirements and sink-mark risk."},
        {title:"Agree tool direction early",why:"Draft and undercut decisions depend on the parting strategy and mould opening direction."}
      ],
      outcomes:["Built an injection-moulding design review checklist","Identified common geometry-related manufacturing risks","Outlined a CAD annotation and tooling-review workflow"],
      reflection:"A future detailed study should select a real material grade, establish tool direction with a mould designer and validate the geometry using appropriate mould-flow analysis.",
      note:"Design study / learning activity. No mould-flow simulation or physical mould trial is claimed."
    }
  },
];\n