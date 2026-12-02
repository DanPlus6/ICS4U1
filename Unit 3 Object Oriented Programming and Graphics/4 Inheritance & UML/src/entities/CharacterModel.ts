import { GameObject } from "./GameObject.ts";

export class CharacterModel extends GameObject {
    public static readonly DIR_D: string = 'down';
    public static readonly DIR_U: string = 'up';
    public static readonly DIR_L: string = 'left';
    public static readonly DIR_R: string = 'right';

    private _speed: number; // the player’s movement speed
    private _theta: number;

    public get speed(): number { return this._speed; }

    protected constructor(
        x: number, y: number, width: number, height: number,
        speed: number, theta: number
    ) {
        super(x, y, width, height);
        this._speed = speed;
        this._theta = theta;
    }
}
