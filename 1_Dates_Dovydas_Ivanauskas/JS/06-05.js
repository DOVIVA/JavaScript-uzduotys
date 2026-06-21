
//nesuprantu kaip gaut pagal visus skirtingu varintas console. Tik varianta sugalvoju, kad atskirus const datas fiksuotas

const Date1 = new Date('11/14/2013 00:00');
const Date2 = new Date('11/14/2013 00:00');

function compare_dates (compare){

 if (Date1 > Date2) {
    return "Date1 > Date2";
  } else if (Date1 < Date2) {
    return "Date1 < Date2";
  } else {
    return "Date1 = Date2";
  }
}

// Write a JavaScript function to compare dates (i.e. greater than, less than or equal to). 

// Test Data :
console.log(compare_dates(new Date('11/14/2013 00:00'), new Date('11/14/2013 00:00'))); 
console.log(compare_dates(new Date('11/14/2013 00:01'), new Date('11/14/2013 00:00'))); 
console.log(compare_dates(new Date('11/14/2013 00:00'), new Date('11/14/2013 00:01')));
// Output :
// "Date1 = Date2" 
// "Date1 > Date2" 
// "Date2 > Date1"


