#include <iostream> 
#include <string>
using namespace std ; 




/* 

what is abstraction ?
It is providing only essential information to the outside class 
without including implementation details. 

what is abstract classes ? {learn via sololearn about abstraction}
Classes that have the virtual functions and can be used only as the base classes, and 
Objects of these classes cannot be created, but only be used by creating the inheritance from these classes. 


*/


class Vehicle {

    public : 
    virtual void drive() = 0;

     // For this class, we cannot create an object, as
     //  it contains a virtual function and it is an abstract class. 
};

class Car : public Vehicle{

    public : 
     void drive(){
        cout << "I am a car";
     }
};


class Truck : public Vehicle{

    public : 
     void drive(){
        cout << "I am a truck";
     }
};


int main(){

    Car c ;
    Truck t;

    c.drive();
    t.drive();



    return 0 ; 
}