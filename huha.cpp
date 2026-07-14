#include <GL/glew.h>
#include <GLFW/glfw3.h>
#include <iostream>

int main() {
    glfwInit();

    GLFWwindow* window =
        glfwCreateWindow(800, 600, "Black Hole", NULL, NULL);

    glfwMakeContextCurrent(window);
    glewInit();

    while (!glfwWindowShouldClose(window)) {
        glClearColor(0.0,0.0,0.0,1.0);
        glClear(GL_COLOR_BUFFER_BIT);

        glBegin(GL_TRIANGLE_FAN);
        glColor3f(0,0,0);

        glVertex2f(0,0);

        for(int i=0;i<=360;i++){
            float a=i*3.14159/180.0;
            glVertex2f(cos(a)*0.2,sin(a)*0.2);
        }

        glEnd();

        glfwSwapBuffers(window);
        glfwPollEvents();
    }

    glfwTerminate();
}