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

/** Number of roaming training bots, i.e. the number of bot zones a map needs. */
declare const botCount: number;
/** Movement stats of the starter kit, or of a heavier kit with `gun`, `scope` and `mod`. */
declare function kit(gun?: number, extra?: {
    scope?: number;
    mod?: number;
}): {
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
/** Advances the walk by `frames` steps of 1/120 s with the given keys held. */
declare function step(walk: MapWalk, frames: number, ...codes: string[]): void;
/** Replaces `document` with a stub so scene code that paints canvas textures runs in Node. */
declare function withCanvasStub<R>(run: () => R): R;
/** The pull-up bars the player can grab on this walk. */
declare function barsOf(walk: MapWalk): ExerciseBar[];
/** Puts the player on the ground in front of a bar, facing it, from side `direction` (±1). */
declare function standAtBar(walk: MapWalk, bar: ExerciseBar, direction?: number): void;
/**
 * Plays one jump of a route: starts on the landing of `a`, sprints towards `b`,
 * jumps at the edge (with a double jump) and reports whether it lands on `b`.
 */
declare function jumpLeg(walk: MapWalk, a: Equipment, b: Equipment, spec?: {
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
}): boolean;

/** A launch pad on the ground. `yaw` points in the direction of the jump. */
type Launch = {
    x: number;
    z: number;
    y: number;
    yaw: number;
};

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

type Test = (name: string, fn: () => void | Promise<void>) => unknown;
type Assert = any;
type AnyMap = MapDefinition & {
    court?: CourtPlan;
};
/** Checks that the playable maps have unique ids and appear in the map menu. */
declare function registerMenuTest(test: Test, assert: Assert, entries: [string, MapDefinition][]): void;
/** Registers the contract tests for each map. */
declare function registerMapTests(test: Test, assert: Assert, entries: [string, AnyMap][]): void;

export { barsOf, botCount, jumpLeg, kit, registerMapTests, registerMenuTest, standAtBar, step, withCanvasStub };
