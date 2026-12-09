import { readFileSync } from 'node:fs';

const unsortedNum = readFileSync('./unsorted-decimal-array.json', 'utf-8');
export const unsortedArr: number[] = JSON.parse(unsortedNum);

 export function bubbleSort(numArr: number[], direction: "ascending" | "descending" = "ascending"): number[] {
     const sortedArr = Array.from(numArr);

     if(sortedArr.length <= 1 || sortedArr.length === 0){
         return sortedArr;
         }


         for(let i = 0; i < sortedArr.length - 1; i++){
             for(let j = 0; j < sortedArr.length - 1 - i; j++){
                 if(direction === "descending"){
                     if(sortedArr[j] < sortedArr[j+1]){
                         [sortedArr[j], sortedArr[j+1]] = [sortedArr[j+1], sortedArr[j]];
                     }
                 }else {
                     if(sortedArr[j] > sortedArr[j+1]){
                         [sortedArr[j], sortedArr[j+1]] = [sortedArr[j+1], sortedArr[j]];
                     }
                 }
             }
         }
         return sortedArr;
 }

