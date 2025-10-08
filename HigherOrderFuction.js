function checkTeaType(teaType){
    return `Making a ${teaType}`;
}


function createTeaMaker(teaType) {
  return checkTeaType(teaType);
}

let teaMaker = createTeaMaker('green tea');
console.log(teaMaker); 