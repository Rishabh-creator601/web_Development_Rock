#include <iostream>
#include <cstring>
#include <string>
using namespace std ; 



//concepts 
//  1)  constructor 
//  2)  constructor overloading 
//  3)  copy constructor
//  4)  destructor 




class Student {

    public :
    char name[50];
    int marks ; 
    int rollno ;

    // paramterized constructor 

    Student(char new_name[50]){
        strncpy(name,new_name,sizeof(name));
        cout <<  "Initialzed name " << name; 
    }

    // constructor overloading

    Student(char new_name[50] , int marks_){
        strncpy(name,new_name,sizeof(name));
        marks  = marks_;
        cout <<  "Initlalized : " <<  name << " " <<  marks ; 

    }

    // copy constructor 

    Student(Student& B ){
        strncpy(name,B.name,sizeof(name));
        marks =  B.marks ; 
    }



    ~Student(){
        cout << "\ndestructor called ";
    }
};


int main(){


   Student st("rishabh",34); 

   



    return 0 ;
}