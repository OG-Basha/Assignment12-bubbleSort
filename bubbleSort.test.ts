import { expect, test } from 'vitest';
import { bubbleSort } from './bubbleSort.ts';


test('sorts an unsorted array with several passes', () =>{
    const unsorted = [4, 6, 2, 7, 3];
    expect(bubbleSort(unsorted)).toEqual([2, 3, 4, 6, 7]);
})

test('returns same array if array is sorted already', () => {
    const sorted = [1, 2, 3, 4, 5];
    expect(bubbleSort(sorted)).toEqual([1, 2, 3, 4, 5]);
    })

test('sorts in descending order', () =>{
    const sortDesc = [1, 2, 3, 4, 5];
    expect(bubbleSort(sortDesc, "descending")).toEqual([5, 4, 3, 2, 1]);
})

test('sorts duplicate values next to each other', () =>{
    const duplicate = [2, 7, 5, 2, 1];
    expect(bubbleSort(duplicate)).toEqual([1, 2, 2, 5, 7]);
})

test('sorts array containing negative, zero, and decimals normally', () =>{
    const versArr = [5, 4, -8, 0, -15, 2.35, -7.3];
    expect(bubbleSort(versArr)).toEqual([-15, -8, -7.3, 0, 2.35, 4, 5]);
})

test('returns the array if it contains one element', () =>{
    const oneArr = [5];
    expect(bubbleSort(oneArr)).toEqual([5]);
})

test('returns empty array if it gets empty array', () =>{
    const emptyArr: number[] = [];
    expect(bubbleSort(emptyArr)).toEqual([]);
})

