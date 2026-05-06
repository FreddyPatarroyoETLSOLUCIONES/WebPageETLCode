import { ModalType } from "./modalTypes";

export class ModalInfo {
    message!: string;
    type!: ModalType;

    constructor(message: string = '', type: ModalType = ModalType.Alert) {
        this.message = message;
        this.type = type;
    }
}