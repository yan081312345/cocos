import { _decorator, Component, Node, director } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Load')
export class Load extends Component {
    start() {
        this.scheduleOnce(() => {
            director.loadScene('02-Start');
        }, 3);
    }

    update(deltaTime: number) {
        
    }
}


