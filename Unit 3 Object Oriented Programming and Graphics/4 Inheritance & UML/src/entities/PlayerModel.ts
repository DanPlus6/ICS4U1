import { CharacterModel } from './CharacterModel.ts';

export class PlayerModel extends CharacterModel {
    constructor(x: number, y: number, w: number, h: number, spd: number, theta: number) {
        super(x,y,w,h,spd,theta);
    }
}
