import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Balloon')
export class Balloon extends Component {

    @property(Node)
    RedBalloon: Node = null;
    @property(Node)
    FenBalloon: Node = null;
    @property(Node)
    HuangBalloon: Node = null;

    @property
    speed: number = 400;

    private balloonNode: Node = null;

    start() {

    }

    update(deltaTime: number) {
        if (this.RedBalloon) {
            const p = this.RedBalloon.position;
            this.RedBalloon.setPosition(p.x, p.y + this.speed * deltaTime, p.z);
        }
        if (this.FenBalloon) {
            const p = this.FenBalloon.position;
            this.FenBalloon.setPosition(p.x, p.y + this.speed * deltaTime, p.z);
        }
        if (this.HuangBalloon) {
            const p = this.HuangBalloon.position;
            this.HuangBalloon.setPosition(p.x, p.y + this.speed * deltaTime, p.z);
    }

}

}

