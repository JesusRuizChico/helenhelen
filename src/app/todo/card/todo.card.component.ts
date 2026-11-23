import { Component, Input, OnInit } from "@angular/core";
// Asegúrate de importar TStatus (o como se llame tu enum/tipo) desde el archivo correspondiente
import { ITodo, TStatus } from "../../structures/todos"; 
import { trigger, state, style, animate, transition } from "@angular/animations";
import { TodoService } from "../../services/todos.service";
import * as moment from 'moment';
moment.locale('es'); // Establece el idioma a español

@Component({
    selector: 'todo-card',
    templateUrl: './todo.card.component.html', // <-- 1. Coma agregada aquí
    animations: [
        trigger('stateAnimation', [
            state('0, void', style({
                transform: 'translateX(0)',
                opacity: 1
            })),
            state('1', style({
                transform: 'translateX(-100%)',
                opacity: 0
            })),
            transition('0 => 1', [
                animate(200, style({transform: 'translateX(0)', opacity: 0})),
                animate(200)    
            ])
        ]),
        trigger('pressAnimation', [ // <-- 2. Corchete en lugar de llave
            state('up, void', style({
                transform: 'translateX(0)'
            })),
            state('down', style({
                transform: 'translateX(-100px)'
            })),
            transition('up => down', [
                animate(100, style({transform: 'translateX(0)'})),
                animate(100)
            ])
        ]) // <-- 2. Cierre de corchete en lugar de llave
    ]
})
export class TodoCardComponent implements OnInit {
    @Input() todo!: ITodo;
    @Input() listId!: string;
    public press: string = 'up';

   // Asignar moment a una propiedad de la clase
    constructor(private todoS: TodoService) { }



    ngOnInit(): void {
        console.log('deadline', this.todo.deadline);
    }

    completed() {
        this.todo.status = TStatus.Completed; 
        this.todoS.update(this.listId, this.todo);
    }

    moment(date: any) {
        return {
            fromNow: () => {
                if (!date) return '';
                const d = typeof date.toDate === 'function' ? date.toDate() : (date instanceof Date ? date : new Date(date));
                const now = new Date();
                const diffMs = d.getTime() - now.getTime();
                const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

                if (diffDays > 1) {
                    return `Faltan ${diffDays} días`;
                } else if (diffDays === 1) {
                    return 'Falta 1 día';
                } else if (diffDays === 0) {
                    const diffHours = Math.round(diffMs / (1000 * 60 * 60));
                    if (diffHours > 0) {
                        return `Faltan ${diffHours} hora${diffHours === 1 ? '' : 's'}`;
                    } else if (diffHours < 0) {
                        return `Venció hace ${Math.abs(diffHours)} hora${Math.abs(diffHours) === 1 ? '' : 's'}`;
                    }
                    return 'Vence hoy';
                } else if (diffDays === -1) {
                    return 'Venció hace 1 día';
                } else {
                    return `Venció hace ${Math.abs(diffDays)} días`;
                }
            }
        };
    }
}