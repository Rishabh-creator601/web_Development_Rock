#include <iostream>
using namespace std ;



/* 
Inheritance is the concept/mechanism (the process), 
while a derived class is the result (the new class created by that process).


just keep in mind that protected members can still be accessed by member functions 
inside the base class itself, 
as well as inside any derived class,
 while remaining hidden from outside code (like main()).


 Types of inhetitance : 
 single
 multiple 

*/



class Vehicle {

    protected :
    int hp;
    
    
};

class Payment {

    public : 
    int payment ;


     Payment(){

        cout << "make payment done";
        
    }
};



class Car : public Vehicle,public Payment{

    public : 
     void gethp(){
        cout << hp; 
     }
};





int main(){


  Car c; 
  c.gethp();

    return 0 ; 
}