import { GameObject } from "./GameObject.ts";

export abstract class Character extends GameObject {
    public static readonly DIR_D: string = 'down';
    public static readonly DIR_U: string = 'up';
    public static readonly DIR_L: string = 'left';
    public static readonly DIR_R: string = 'right';

    protected speed: number; // the player’s movement speed
    protected theta: number;

    public get gSpeed(): number { return this.speed; }

    protected constructor(
        x: number, y: number, width: number, height: number,
        speed: number, theta: number
    ) {
        super(x, y, width, height);
        this.speed = speed;
        this.theta = theta;
    }

    public move(): void {

    }

    public abstract speak(): void;
}
