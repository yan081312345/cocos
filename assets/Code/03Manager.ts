import { _decorator, Component, Node, director } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Manager03')
export class Manager03 extends Component {

    @property(Node)
    HeiLogo: Node = null;
    @property(Node)
    GameLogo: Node = null;
    @property(Node)
    MyLogo: Node = null;
    @property(Node)
    BalloonLogo: Node = null;

    start() {
        if (this.HeiLogo) {
            this.HeiLogo.on(Node.EventType.TOUCH_END, () => {
                director.loadScene('02-Start');
            });
        }

        if (this.GameLogo) {
            this.GameLogo.on(Node.EventType.TOUCH_END, () => {
                director.loadScene('03-Game');
            });
        }

        if (this.MyLogo) {
            this.MyLogo.on(Node.EventType.TOUCH_END, () => {
                director.loadScene('04-My');
            });
        }

        if (this.BalloonLogo) {
            this.BalloonLogo.on(Node.EventType.TOUCH_END, () => {
                director.loadScene('05-BalloonStart');
            });
        }
    }

    update(deltaTime: number) {
        
    }
}


