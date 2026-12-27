#include <iostream>
#include <string>
using namespace std ; 



/* In object-oriented programming (OOP), 
a static member is a variable or function that belongs to the class itself rather than to 
any specific object (instance) of that class.

Normally, every time you create an object, 
it gets its own separate copy of the class's variables. 
A static member breaks that rule—there is only one copy shared across all objects of that class.
*/


class Student { 



    public:
    string  name;
    int marks; 
    static int total_students ;


    Student(string name_,int marks_){

        name =  name_;
        total_students += 1 ; 
        marks =  marks_;

    }

    void display_student(){

        cout <<  name <<  marks << endl  ;
    }


    void display_total_count(){
        cout << "\ntotal students is " <<  total_students;
    }
};


int Student::total_students = 0;


int main(){

    
    Student st("rishabh",34);
    Student st2("rohit",45);

    st.display_student();
    st2.display_total_count();


    return 0;
}