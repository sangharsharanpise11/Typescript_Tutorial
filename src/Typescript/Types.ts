//Types in Typescript :
// -  define custom data type for object, function

// - what is type ?
// - define type
// - how to use type
// - difference between interface and type

  type DataType = {name : string, email: string}

  interface a {name: string}
  interface b extends a {email: string}

  var empData1:DataType={
    name: 'sangharsha',
    email:'sangh@test.com'
  }

  var studentData1:DataType={
    name: 'sang',
    email:'sangh@test.com'
  }

  // Type : cant use extend keyword here, can use union here
  // Interface : can use extend keyword here, cant use union here