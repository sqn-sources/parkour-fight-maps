import * as T from 'three';

type Sight = {
    shape: number;
    ink: number;
    size: number;
};
type SightMap = Partial<Record<number, Sight>>;

type Kit = {
    gun: number;
    carbon: boolean;
    material?: number;
    scope: number;
    sights?: SightMap;
    laser?: boolean;
    mod?: number;
    skin?: number;
};
declare function stats(kit: Kit, outfit?: number): {
    jumps: number;
    triple: boolean;
    health: number;
    damage: number;
    pellets: number;
    cone: number;
    burst: number;
    mass: number;
    sprint: number;
    height: number;
    endurance: number;
    safe: number;
    climb: number;
    reach: number;
    kick: number;
    ammo: number;
    reload: number;
    name: string;
    type: string;
    rpm: number;
    auto: boolean;
    length: number;
} | {
    jumps: number;
    triple: boolean;
    health: number;
    damage: number;
    pellets: number;
    cone: number;
    burst: number;
    mass: number;
    sprint: number;
    height: number;
    endurance: number;
    safe: number;
    climb: number;
    reach: number;
    kick: number;
    ammo: number;
    reload: number;
    name: string;
    type: string;
    rpm: number;
    auto: boolean;
    length: number;
} | {
    jumps: number;
    triple: boolean;
    health: number;
    damage: number;
    pellets: number;
    cone: number;
    burst: number;
    mass: number;
    sprint: number;
    height: number;
    endurance: number;
    safe: number;
    climb: number;
    reach: number;
    kick: number;
    ammo: number;
    reload: number;
    name: string;
    type: string;
    rpm: number;
    auto: boolean;
    length: number;
};
type Stats = ReturnType<typeof stats>;
type Box = {
    x: number;
    z: number;
    w: number;
    d: number;
    top: number;
    bottom: number;
    stair?: boolean;
};

/** One obstacle of a playground. Coordinates are in metres, y is up. */
type Equipment = Box & {
    /** Route number painted on the landing (towers of the numbered route). */
    number?: number;
    kind: 'tower' | 'deck' | 'vault' | 'panel' | 'beam' | 'print' | 'slope' | 'rail' | 'post';
};
/** Solid block standing on the ground (or a suspended deck for `kind: 'deck'`). */
declare function piece(kind: Equipment['kind'], x: number, z: number, w: number, d: number, top: number): Equipment;
/** A steel bar. Give either `w` (east-west bar) or `d` (north-south bar) and leave the other 0. */
declare function rail(x: number, z: number, w: number, d: number, top: number): Equipment;
declare function railFeet(o: Equipment): {
    x: number;
    z: number;
    w: number;
    d: number;
    bottom: number;
    top: number;
}[];

declare function exerciseBars(pieces: Equipment[], base?: number): {
    x: number;
    z: number;
    y: number;
    base: number;
    horizontal: boolean;
    half: number;
}[];
type ExerciseBar = ReturnType<typeof exerciseBars>[number];
declare function reachBar(p: Movement, bars: ExerciseBar[]): {
    x: number;
    z: number;
    y: number;
    base: number;
    nx: number;
    nz: number;
    yaw: number;
} | undefined;
declare class BarGrip {
    readonly anchor: NonNullable<ReturnType<typeof reachBar>>;
    private start;
    private time;
    lift: number;
    constructor(p: Movement, anchor: BarGrip['anchor']);
    update(p: Movement, dt: number, held: boolean): boolean;
}

declare const skyline: {
    blocks: Box[];
    pads: {
        x: number;
        z: number;
        y: number;
    }[];
    bots: {
        x: number;
        y: number;
        z: number;
        range: number;
    }[];
    checkpoints: Box[];
};
type Terrain = Pick<typeof skyline, 'blocks' | 'pads'>;

declare const eye = 1.58;
declare class Movement {
    private terrain;
    private bars;
    bar?: BarGrip;
    private releasedBar;
    get nearbyBar(): {
        x: number;
        z: number;
        y: number;
        base: number;
        nx: number;
        nz: number;
        yaw: number;
    } | undefined;
    constructor(terrain?: Terrain, bars?: ExerciseBar[]);
    x: number;
    y: number;
    z: number;
    vx: number;
    vy: number;
    vz: number;
    yaw: number;
    pitch: number;
    grounded: boolean;
    climbing: boolean;
    stamina: number;
    running: boolean;
    crouch: number;
    sliding: number;
    rolling: number;
    private rollWindow;
    private controlHeld;
    private slideCooldown;
    get lookPitch(): number;
    get viewHeight(): number;
    private posture;
    exhausted: boolean;
    peak: number;
    boosted: boolean;
    tuck: boolean;
    manualStow: boolean;
    holster: number;
    step: number;
    roll: number;
    airJumps: number;
    doubleJumped: boolean;
    tripleJumped: boolean;
    private wallGrace;
    private recovery;
    private coyote;
    private buffer;
    climbed: number;
    private floorAtJump;
    private vault?;
    get vaulting(): number;
    private mantle?;
    get pulling(): number;
    private nx;
    private nz;
    private lockout;
    damage: number;
    sound: string;
    jump(): void;
    private clearLedge;
    private quickVault;
    private pullUp;
    update(dt: number, keys: Set<string>, s: Stats, firing?: boolean): void;
    get stowed(): boolean;
}

/** Languages of the game, each named in its own language. English is the default. */
declare const languages: readonly [{
    readonly code: "en";
    readonly name: "English";
}, {
    readonly code: "cs";
    readonly name: "Čeština";
}, {
    readonly code: "de";
    readonly name: "Deutsch";
}, {
    readonly code: "es";
    readonly name: "Español";
}, {
    readonly code: "fr";
    readonly name: "Français";
}, {
    readonly code: "pl";
    readonly name: "Polski";
}, {
    readonly code: "pt";
    readonly name: "Português (Brasil)";
}, {
    readonly code: "ru";
    readonly name: "Русский";
}, {
    readonly code: "zh";
    readonly name: "简体中文";
}, {
    readonly code: "ja";
    readonly name: "日本語";
}];
type Language = (typeof languages)[number]['code'];
/**
 * A text shown to players: plain English, or English with translations, e.g.
 * `{ en: 'West edge', cs: 'Západní okraj' }`. English is required.
 */
type Text = string | ({
    en: string;
} & Partial<Record<Language, string>>);
/** The language of this session. */
declare const language: () => "en" | "cs" | "de" | "es" | "fr" | "pl" | "pt" | "ru" | "zh" | "ja";
/**
 * Translates an English text. `{name}` placeholders are filled from `values`;
 * a translation with plural forms picks the form for `values.n`.
 * Always pass a string literal, so that the locale tests can find every text.
 * Maps get it from the SDK, but it only knows the game's own texts: a map's
 * own texts are `Text` objects such as `{ en: 'Pit', cs: 'Jáma' }`.
 */
declare function t(english: string, values?: Record<string, string | number>): string;
/** The text in the current language, or in English when it has no translation. */
declare function localize(text: Text): string;

/** The game's renderer with post-processing, as a map's render() uses it. */
interface GraphicsPass {
    /** Planar reflection of the scene for water surfaces. */
    readonly reflection: T.WebGLRenderTarget;
    /** Renders the frame. `ground` receives contact shadows; `waterLevel` clips the reflection. */
    render(scene: T.Scene, camera: T.PerspectiveCamera, time: number, ground: T.Object3D, waterLevel?: number): void;
}
/** A circle where one training bot walks around: centre and radius in metres. */
type Zone = [x: number, z: number, radius: number];
/** Where the eight roaming training bots may walk. */
type BotArea = {
    /** Eight zones, one for each bot. */
    zones: Zone[];
    /** Terrain height. Return NaN where nobody can stand (water). Defaults to 0. */
    ground?: (x: number, z: number) => number;
    /** Extra restriction, e.g. keep the bots on dry land. */
    walkable?: (x: number, z: number) => boolean;
};
/** The player's movement on the map, created anew for every spawn. */
interface MapWalk {
    readonly body: Movement;
    readonly swimming: boolean;
    /** Teleports to the spot with this index (see `MapDefinition.spots`). */
    visit(index: number): void;
    update(dt: number, keys: Set<string>, stats: Stats, firing?: boolean): void;
}
/** The rendered map, built once when the player opens it for the first time. */
interface MapWorld {
    scene: T.Scene;
    /** Every collider of the map, including scenery such as trees and benches. */
    solids: Box[];
    render(renderer: T.WebGLRenderer, camera: T.PerspectiveCamera, time: number, quality: number): void;
}
/** What the overhead map (key M) shows. */
type MinimapView = {
    x: number;
    z: number;
    yaw: number;
    enemies: {
        x: number;
        z: number;
    }[];
};
interface MapDefinition {
    /** Unique, stable identifier: lowercase letters, digits and dashes. */
    id: string;
    /**
     * Name of the playground shown in the menu and in the HUD. Every text a player
     * sees is a `Text`: English, optionally with translations, e.g.
     * `{ en: 'West edge', cs: 'Západní okraj' }`.
     */
    name: Text;
    /** City or district. */
    city: Text;
    /** One sentence for the map menu. */
    description: Text;
    /** Author or authors, shown in the menu. */
    author?: string;
    /** Lower numbers come first in the menu. Community maps default to 100. */
    order?: number;
    /** Names of the travel spots offered on the overhead map. Index 0 is the start. */
    spots: Text[];
    /** Spot used for the first spawn and every respawn. Defaults to 0. */
    startSpot?: number;
    /** The map has deep water: the controls help then lists swimming. */
    water?: boolean;
    /** Builds the 3D scene. Runs in the browser only. */
    build(fx: GraphicsPass): MapWorld;
    /** Creates the player's movement on top of the world's colliders. */
    walker(solids: Box[]): MapWalk;
    bots: BotArea;
    /** Menu card picture: an SVG with viewBox="0 0 320 194". */
    preview(): string;
    /** Overhead map with a `visit-<index>` button for every spot. */
    minimap(view: MinimapView): string;
    /** Line under the map name in the HUD. Defaults to "<city> / Free training". */
    status?(x: number, z: number, cameraY: number): Text;
}
/** Identity helper that type-checks a map definition. */
declare function defineMap<M extends MapDefinition>(map: M): M;

/** Real playgrounds are enlarged five times so the towers fit around them. */
declare const enlargement = 5;
/** One numbered tower: centre, landing height and optionally its footprint (default 5.8 × 5.8 m). */
type Step = [x: number, z: number, height: number, width?: number, depth?: number];
/** A launch pad on the ground. `yaw` points in the direction of the jump. */
type Launch = {
    x: number;
    z: number;
    y: number;
    yaw: number;
};
/**
 * A high side run of 3-wide zig-zag rows of towers rising to ~18 m and back.
 * `dir` is the z direction of the rows (±1), `side` the x direction across the row (±1).
 */
type SideRun = [x: number, z: number, dir: number, side: number, count: number];
/**
 * Builds the numbered tower route and the side runs with their launch pads.
 * Keep the horizontal gaps short enough to cross with the stock movement physics
 * (8 m between centres and at most ~2.4 m climb per jump work with every kit).
 */
declare function towerCourse(steps: Step[], runs?: SideRun[], starter?: Equipment['kind']): {
    pieces: Equipment[];
    route: Equipment[];
    pads: Launch[];
};
/** SVG of the numbered route and the launch pads for an overhead map. */
declare function routeMarks(route: Equipment[], pads: Launch[]): string;

/** Plan of a fenced playground centred on the origin. */
type CourtPlan = {
    pieces: Equipment[];
    route: Equipment[];
    pads: Launch[];
    halfWidth: number;
    halfDepth: number;
    /** z coordinate of the start, in front of the first numbered block. */
    spawn: number;
    /** The player cannot leave this rectangle (half extents). */
    bounds: {
        x: number;
        z: number;
    };
};
/** Colliders of a court: the ground slab, every piece and the feet of every rail. */
declare function courseBlocks({ pieces, bounds }: CourtPlan): Box[];
/** Walking on a flat court. Spot 0 is the start, 1 the west entrance and 2 the east entrance. */
declare class CourtWalk {
    readonly court: CourtPlan;
    readonly body: Movement;
    readonly swimming = false;
    constructor(court: CourtPlan, solids?: Box[]);
    visit(index: number): void;
    update(dt: number, keys: Set<string>, stats: Stats, firing?: boolean): void;
}

declare function randomSequence(seed: number): () => number;
declare function texture(size: number, draw: (c: CanvasRenderingContext2D) => void): T.CanvasTexture;
declare class Batch {
    private parts;
    add(geo: T.BufferGeometry, x: number, y: number, z: number, w: number, h: number, d: number, color: number | T.Color, rotation?: number, tilt?: number, roll?: number): void;
    private push;
    box(x: number, y: number, z: number, w: number, h: number, d: number, c: number | T.Color, r?: number, tilt?: number, roll?: number): void;
    cylinder(x: number, y: number, z: number, r: number, h: number, c: number | T.Color): void;
    stone(x: number, y: number, z: number, w: number, h: number, d: number, c: number | T.Color, r?: number): void;
    hip(x: number, y: number, z: number, w: number, h: number, d: number, c: number, r?: number): void;
    rod(a: T.Vector3, b: T.Vector3, width: number, c: number | T.Color, ratio?: number): void;
    build(root: T.Object3D, material?: T.Material, shadow?: boolean): void;
}

/** Finish of the concrete towers: two alternating facade colours and the spacing of the horizontal joints. */
type TowerStyle = {
    facades: [number, number];
    /** Vertical distance between the joints in metres. */
    pitch: number;
    /** Joint colour. Defaults to the dark steel trim. */
    joints?: number;
};
/** Adds 3D models of all pieces to the scene. Static parts go to the batch `b`. */
declare function equipment(scene: T.Scene, b: Batch, pieces: Equipment[], style?: TowerStyle, base?: number): void;

type SurfaceShape = 'oval' | 'rect';
/** The playground surface as SVG, centred on the origin. */
declare function surfaceSvg(shape: SurfaceShape, w: number, d: number, fill: string): string;
type PreviewSpec = {
    pieces: Equipment[];
    /** Divide all sizes by this factor, e.g. 5 to show the real playground of an enlarged court. */
    factor?: number;
    /** Pixels per metre of the isometric projection. */
    zoom: number;
    grass: string;
    /** SVG of the surface drawn on the ground plane in real metres (see `surfaceSvg`). */
    surface: string;
    trees: [x: number, z: number][];
    /** Extra SVG drawn on the ground plane, e.g. a river. */
    decoration?: string;
};
declare function isoPreview(spec: PreviewSpec): string;
type CourtMinimapSpec = {
    name: Text;
    city: Text;
    halfWidth: number;
    halfDepth: number;
    bounds: {
        x: number;
        z: number;
    };
    pieces: Equipment[];
    route: Equipment[];
    pads: Launch[];
    /** SVG of the surface (see `surfaceSvg`). */
    surface: string;
    spots: Text[];
};
/** Overhead map of a court with the route, launch pads, bots and travel buttons. */
declare function courtMinimap(spec: CourtMinimapSpec, { x, z, yaw, enemies }: MinimapView): string;

/** Everything a `scenery` hook needs to add landmarks around the court. */
type SceneryContext = {
    scene: T.Scene;
    /** Batched boxes, cylinders, roofs and stones. Built after the hook returns. */
    batch: Batch;
    /** Add a collider here for anything the player can reach. */
    solids: Box[];
    /** Deterministic random numbers continuing after the trees. */
    rand: () => number;
    court: CourtPlan;
};
type CourtSpec = {
    id: string;
    name: Text;
    city: Text;
    description: Text;
    author?: string;
    order?: number;
    /** Shape of the playground surface. */
    shape: SurfaceShape;
    /** Half-width (x) and half-depth (z) of the real playground surface in metres. */
    size: [halfWidth: number, halfDepth: number];
    /** The real playground is enlarged by this factor around the training area. Default 5. */
    scale?: number;
    /** The real equipment in metres, relative to the centre of the training area. */
    training: Equipment[];
    /** Position of the training area on the enlarged court. */
    trainingAt: [x: number, z: number];
    /** The numbered tower route. The first step is a low block next to the start. */
    route: Step[];
    /** High side runs, each with a launch pad. */
    sideRuns?: SideRun[];
    /** Kind of the first numbered block. Default 'slope'. */
    starter?: Equipment['kind'];
    towers: TowerStyle;
    colors: {
        /** Grass texture base. */
        lawn: string;
        /** Playground surface in 3D. */
        surface: string;
        /** Edge of the surface in 3D. */
        edge: string;
        /** Surface colour in the menu card and on the overhead map. */
        plan: string;
        /** Grass in the menu card. */
        menuGrass: string;
    };
    trees: {
        /** Random seed of the park around the court. */
        seed: number;
        /** Minimum tree height in metres (each tree adds up to 8 m). */
        height: number;
        /** Return true where no tree may grow (apart from the court and its entrance). */
        clearing?: (x: number, z: number) => boolean;
        /** Trees drawn in the menu card, in real metres. */
        menu: [x: number, z: number][];
    };
    /** Pixels per metre in the menu card. Default 6.25. */
    menuZoom?: number;
    /** Landmarks outside the fence: buildings, hills, towers. */
    scenery?: (ctx: SceneryContext) => void;
    /** Bot zones. Defaults to eight zones spread over the court. */
    zones?: Zone[];
};
/** Lays out the enlarged court: tower route, side runs and the real training area. */
declare function courtPlan(spec: CourtSpec): CourtPlan;
/**
 * A complete map of a fenced outdoor playground from a declarative description:
 * the real equipment, a numbered tower route, side runs with launch pads, a park
 * with trees around it and optional landmarks.
 */
declare function defineCourt(spec: CourtSpec): MapDefinition & {
    court: CourtPlan;
};

/**
 * Deciduous trees and birches with instanced leaf clusters. Call `tree()` for
 * every tree, then `finish()` once. Trunks are added to `solids` so the player
 * and the bots collide with them. `ground` gives the terrain height under a tree.
 */
declare function grove(scene: T.Scene, b: Batch, solids: Box[], rand: () => number, ground?: (x: number, z: number) => number): {
    tree: (x: number, z: number, h: number, narrow: boolean, y?: number, birch?: boolean) => void;
    trunks: [number, number][];
    leaves: Batch;
    plane: T.PlaneGeometry;
    finish: () => void;
};

declare function markings(scene: T.Scene, time: {
    value: number;
}, route: Equipment[], pads: Launch[], base?: number): void;

declare function outdoors(extent: number): {
    scene: T.Scene;
    time: {
        value: number;
    };
};

declare function btn(action: string, body: string, cls?: string, title?: string): string;

/** GLSL with `noise()` and `submerged()` for water surfaces and the underwater view. */
declare const waterShader: string;

/** Starts the full game in the page's #app element with these maps in Parkour Maps. */
declare function startGame(entries: [path: string, map: MapDefinition | undefined][]): Promise<void>;

export { Batch, CourtWalk, Movement, btn, courseBlocks, courtMinimap, courtPlan, defineCourt, defineMap, enlargement, equipment, exerciseBars, eye, grove, isoPreview, language, languages, localize, markings, outdoors, piece, rail, railFeet, randomSequence, routeMarks, startGame, surfaceSvg, t, texture, towerCourse, waterShader };
export type { BotArea, Box, CourtMinimapSpec, CourtPlan, CourtSpec, Equipment, ExerciseBar, GraphicsPass, Language, Launch, MapDefinition, MapWalk, MapWorld, MinimapView, PreviewSpec, SceneryContext, SideRun, Stats, Step, SurfaceShape, Text, TowerStyle, Zone };
