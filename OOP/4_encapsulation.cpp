#include <iostream> 
#include <string>
using namespace std ; 




/* 

what is Encapsulation ? 

Encapsulation is the object-oriented programming principle of bundling data (variables)
 and the methods (functions) that operate on that data into a single unit (a class),
  while restricting "direct access"to the internal data and exposing it only through 
  controlled public methods (such as getters and setters)


rom what functions we can access it ? 

You can access private members directly from any member function inside the same 
class—including constructors, destructors, display_student(), setters, and getters. 
You do not have to use getMarks() inside the class itself.
The restriction only applies to code outside the class (like main() or other unrelated classes).

*/


class Student {
    public:
    string  name;
    static int total_students ;

    private :
    int marks;


    Student(string name_,int marks_){

        name =  name_;
        total_students += 1 ; 
        marks =  marks_;

    }

    void setmarks(int marks_){
        marks =  marks_;
    }

    void display_student(){

        cout <<  name <<  marks << endl  ;
    }


    void display_total_count(){
        cout << "\ntotal students is " <<  total_students;
    }
};


int main(){



    return 0 ; 
}