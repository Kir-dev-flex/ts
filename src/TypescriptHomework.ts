// ===================
// ЗАДАНИЕ! Напишите тип которому assignable ЛЮБОЙ массив (не забудьте про as const)
// Без использования any
// Тест кейсы придумайте сами)

function getAnyArray(param: readonly unknown[]) {
    console.log('getAnyArray: ', param)
}
getAnyArray([1, 2, 3])
getAnyArray(['1', '2', '3'])
getAnyArray([])
getAnyArray([1, 2, 3] as const)
getAnyArray([{1:1}, {2:2}])










// ====================
// ЗАДАНИЕ! Напишите тип, которому assignable любой массив длиной больше 1.
// Без использования any.
type ArrayMinLength2 = [unknown, unknown, ...unknown[]]; // То есть делаю массив длиной минимум в два элемента, а остальное - по наличию

function getNotEmptyArray(param: ArrayMinLength2) {
    console.log(param)
}

// @ts-expect-error для пустого массива
getNotEmptyArray([]);

// а тут норм
getNotEmptyArray([1, 2]);
getNotEmptyArray(['a', 'b']);














// ====================
// ЗАДАНИЕ! Типизируйте функцию так, чтобы она могла принять как можно больше безопасных значений.
// Без использования any.
// Нужны ли тут дженерики?

// Видимо да, дженериком нужно.

function structureType<T extends { arr: readonly [unknown, { obj: { name: string } }, ...unknown[]] }>(
    value: T
): string {
    return value.arr[1].obj.name;
}

const structureType1 = {
    arr: [
        1,
        {
        obj: {
            name: "asd",
            value: "",
        },
        },
        {
        hello: 1,
        },
    ],
    value: 1,
} as const;

structureType(structureType1);















// ====================
// ЗАДАНИЕ! Обновите тип прошлой функции, так чтобы можно было добавить несуществующие параметры
// при создании объекта в момент вызова
// см index signature

type ValueType = {
    arr: [
        unknown, // первый элемент может быть любым
        {
        obj?: { name?: string }; // делаем вложенные поля опциональными, чтобы избежать ошибки
        [key: string]: unknown; // index signature разрешает любые поля
        },
        ...unknown[] // остальные элементы
    ];
    [key: string]: unknown; // разрешаем любые дополнительные поля на верхнем уровне
};

function structureType2(value: ValueType): string {
    return value.arr[1].obj?.name ?? '';
}

structureType2({
    arr: [
        {
            obj: {
                name: "asd",
                value: "",
            },
        },
        {
            hello: 1,
        },
    ],
    value: 1,
});







// При пересечении с каким типом всегда будет получаться изначальный тип?

type TestIntersection<T> = T & {};

// либо еще так можно
// type TestIntersection<T> = T & unknown;


export type ResTestIntersection = TestIntersection<string>; // должно быть string











// При пересечении с каким типом всегда будет never?

type TestIntersection2<T> = T & never;
export type ResTestIntersection2 = TestIntersection2<string>; // должно быть never









// При объединении с каким типом всегда будет получаться тот же самый тип?

type TestUnion<T> = T | never;
export type ResTestUnion = TestUnion<number>; // должно быть number







// При объединении с каким типом всегда будет получаться unknown?

type TestUnion2<T> = T | unknown;
export type ResTestUnion2 = TestUnion2<string>; // должно быть unknown








// Как с помощью пересечения можно отфильтровать все числа?

type FilterIntersection<T> = T & string;
export type ResFilterIntersection = FilterIntersection<1 | 2 | "value" | "b">; // должно быть 'value' | 'b'








// Как с помощью пересечения можно достать событие по типу из union?

type FindEventByIntersection<T, K> = T & { type: K };

type Event1 = { type: "user-created"; data: { name: string } };
type Event2 = { type: "user-deleted"; data: { id: number } };

export type ResFindEventByIntersection = FindEventByIntersection<
    Event1 | Event2,
    "user-deleted"
>;

// Res должен быть assignable к Event2











// Напишите такой тип, чтобы функцию можно было вызвать 3 разными способами

type Params =
    | [obj: { isOne: true }, a: number]
    | [obj: { isTwo: true }, a: number, b: number]
    | [obj: { isThree: true }, a: number, b: number, c: number];

function structureUnion(...params: Params[]) {
    console.log(params)
}

// Вот это мой мозг отказывается напрочь понимать, даже не могу сформулировать почему, после сдачи дз пойду еще гуглить про перегрузки

structureUnion({ isOne: true }, 1);
// @ts-expect-error Здесь ошибка, так как при isOne только один дополнительный аргумент
structureUnion({ isOne: true }, 1, 2);
structureUnion({ isTwo: true }, 1, 2);
structureUnion({ isThree: true }, 1, 2, 3);










// Без использования any напишите тип функции, к которому можно присвоить любой callback

function anyCallback(cb: Function) {
    cb()
}

anyCallback((a: number) => 1);
anyCallback((a: string, b: number) => "str");










// Какой тип нужно передать в параметр типа Ref, чтобы этот тип был assignable любой другой Ref?

type Ref<T> = { current: T } | ((value: T) => void);

type SuperRef = Ref<unknown>;

function storeRef(anyRef: SuperRef) {
    console.log(anyRef)
}

const numberRef = {} as Ref<number>;
const stringRef = {} as Ref<string>;

// Вродже должно работать, но у меня пишет ошибку ниже из-за strictFunctionTypes.
storeRef(numberRef);
storeRef(stringRef);













