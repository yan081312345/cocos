import { _decorator, Component, Node, director } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('BalloonStart')
export class BalloonStart extends Component {

    @property(Node)
    StartButton: Node = null;
    @property(Node)
    BackButton: Node = null;

    start() {
        if (this.StartButton) {
            this.StartButton.on(Node.EventType.TOUCH_END, () => {
                director.loadScene('06-Balloon');
            });
        }

        if (this.BackButton) {
            this.BackButton.on(Node.EventType.TOUCH_END, () => {
                director.loadScene('03-Game');
            });
        }
    }

    update(deltaTime: number) {
        
    }
}


