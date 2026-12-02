import { Canvas } from "../core/Canvas.ts";

/** class for managing user/player inputs */
export class InputManager {
        /**
         * static method controlling access to singleton InputManager
         */
        public inst(): InputManager {
                if (!InputManager._inst) {
                        InputManager._inst = new InputManager();
                }
                return InputManager._inst;
        }

        /**
         * check if a user input is currently active
         * @param key querying input
         * @returns whether queried input is currently
         */
        public isDown(key: string) {
                // check truthfulness -- prevent non-existence/not-pressed-before cases
                return !!this.keys.get(key);
        }

        private _inst: InputManager;
        private keys: Record<string, boolean>;

        /** class for managing user/player inputs */
        private constructor() {
                /** map to store status of keys */
                this.keys = {};
        }

        /** clear keys on window unfocus */
        private wUnfocus = () => this.keys.clear();
        /** track keys when pressed */
        private kDown = (e: KeyboardEvent) => this.keys.set(e.key, true);
        /** track keys when released */
        private kUp = (e: KeyboardEvent) => this.keys.set(e.key, false);
        /** track when mouse pressed */
        private mDown = () => this.keys.set('mousedown', true);
        /** track when mouse released */
        private mUp = () => this.keys.set('mouseup', false);

        /** start listening for keyboard & mouse events */
        private start() {
                window.addEventListener('blur',this.wUnfocus);
                window.addEventListener('keydown', this.kDown);
                window.addEventListener('keyup', this.kUp);
                Canvas.inst().cv.addEventListener('mousedown', this.mDown);
                Canvas.inst().cv.addEventListener('mouseup', this.mUp);
        }

        /** stop listening for keyboard & mouse events */
        private stop() {
                window.addEventListener('blur',this.wUnfocus);
                window.removeEventListener('keydown', this.kDown);
                window.removeEventListener('keyup', this.kUp);
                Canvas.inst().cv.removeEventListener('mousedown', this.mDown);
                Canvas.inst().cv.addEventListener('mouseup', this.mUp);
        }
}
