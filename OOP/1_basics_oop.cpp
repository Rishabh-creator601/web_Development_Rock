#include <iostream>
#include <cstring>
using namespace std ; 

// concepts
// 1) public and private 
// 2)  getter and setter 


/* 
1) Byte allocation of an empty class is 1. 
2) When I used `string`, it took 40 bytes, but when I used `char`, it took around 60 bytes. 
3) Reason is simple: 50 bytes in the name of `char`, 
and then 2 bytes for padding, 4 bytes for integer marks, and 4 bytes for integer roll number. 

4) Character takes 1 byte, integer takes 4 bytes, and double takes 8 bytes. 


*/

class Student{

    public :
    char name[50] ; 
    int marks ;
    int rollno;

    void setname(char new_name[50]){

        strncpy(name,new_name,sizeof(name)) ; 

    }

    string getname(){
        return  name;
    }


};

int main(){

    Student st ; 
    st.setname("Rishabh");
    st.marks = 45;
    st.rollno =  1 ; 

    cout << st.getname() << endl;
    cout <<  sizeof(st) << endl ; 



    return 0 ;

}