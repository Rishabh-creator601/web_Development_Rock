#include <iostream> 
using namespace std ;

/* 

Polymorphism means having many forms. Typically, 
polymorphism occurs when there is a hierarchy of classes, and they are related by inheritance. 
It simply means that a single function can have a number of different implementations. 

*/


// COMPILE TIME polymorphism  (function overloading )



class Calculator {
public:
    // Same function name, different parameters
    int add(int a, int b) {
        return a + b;
    }

    int add(int a, int b, int c) {
        return a + b + c;
    }

    double add(double a, double b) {
        return a + b;
    }
};


// Run-Time Polymorphism (Function Overriding with virtual) 
// still confused with inheritance and this type arent they same ? 

class Animal {
public:
    // 'virtual' enables runtime polymorphism
    virtual void sound() {
        cout << "Animal makes a generic sound" << endl;
    }

    virtual ~Animal() {} // Good practice: virtual destructor
};

class Dog : public Animal {
public:
    void sound() override {
        cout << "Dog barks" << endl;
    }
};

int main(){


    return 0 ; 
}