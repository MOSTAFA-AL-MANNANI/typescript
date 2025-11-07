function ex3<T>(arg:T):T{
    return arg
}
console.log(ex3<number>(5));
console.log(ex3<string>("hello"));
console.log(ex3<boolean>(true));
console.log(ex3<number[]>([1,2,3,4,5]));

function ex<T,S>(arg:T|S):T|S{
    return arg
}
console.log(ex<number, string>(5));
console.log(ex<string, boolean>("hello"));