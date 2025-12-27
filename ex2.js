function revarr(arr){
    let index = arr.length/2;
    for (let i=0 ; i<index ; i++){
        let tmp = arr[i];
        arr[i] = arr[arr.length-1-i];
        arr[arr.length-1-i] = tmp;
    }
    return arr;
}
console.log(revarr([1,2,3,4,5]));
