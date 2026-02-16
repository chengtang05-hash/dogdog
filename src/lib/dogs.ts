export interface Dog {
    id: number;
    name: string;
    breed: string;
    age: number;
    price: number;
    image: string;
}

export const DOGS: Dog[] = [
    {
        id: 1,
        name: "Buddy",
        breed: "金毛寻回犬",
        age: 2,
        price: 1200,
        image: "https://placehold.co/600x400?text=Buddy+the+Golden",
    },
    {
        id: 2,
        name: "Luna",
        breed: "西伯利亚雪橇犬 (哈士奇)",
        age: 1,
        price: 1500,
        image: "https://placehold.co/600x400?text=Luna+the+Husky",
    },
    {
        id: 3,
        name: "Charlie",
        breed: "比格犬",
        age: 3,
        price: 800,
        image: "https://placehold.co/600x400?text=Charlie+the+Beagle",
    },
    {
        id: 4,
        name: "Max",
        breed: "德国牧羊犬",
        age: 2,
        price: 1800,
        image: "https://placehold.co/600x400?text=Max+the+Shepherd",
    },
    {
        id: 5,
        name: "Bella",
        breed: "法国斗牛犬",
        age: 1,
        price: 2000,
        image: "https://placehold.co/600x400?text=Bella+the+Bulldog",
    },
    {
        id: 6,
        name: "Rocky",
        breed: "贵宾犬",
        age: 4,
        price: 1100,
        image: "https://placehold.co/600x400?text=Rocky+the+Poodle",
    },
];
