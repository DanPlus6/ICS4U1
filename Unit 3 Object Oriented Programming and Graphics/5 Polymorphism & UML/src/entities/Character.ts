import { GameObject } from "./GameObject.ts";

export abstract class Character extends GameObject {
    public static readonly DIR_D: string = 'down';
    public static readonly DIR_U: string = 'up';
    public static readonly DIR_L: string = 'left';
    public static readonly DIR_R: string = 'right';

    protected speed: number; // the player’s movement speed
    protected theta: number;

    public get getSpd(): number { return this.speed; }
    public get getDir(): number { return this.theta; }

    protected destX: number;
    protected destY: number;

    protected constructor(
        x: number, y: number, width: number, height: number,
        speed: number, theta: number
    ) {
        super(x, y, width, height);
        this.speed = speed;
        this.theta = theta;
    }

    public move(x: number, y: number): void {
        const distX: number = x - this.x;
        const distY: number = y - this.y;

        this.theta = Math.atan2(distY, distX);

        while (this.x != x && this.y != y) {
            this.x += this.speed * Math.cos(this.theta);
            this.y += this.speed * Math.sin(this.theta);
            
            if (this.x >= x && this.y >= y) {
                this.x = x;
                this.y = y;
                break;
            }
        }
    }

    public abstract speak(): void;
}
