import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Headphones, GraduationCap, Users, Brain, Network } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 opacity-90" />
        <img 
          src="/hero-image.jpg" 
          alt="Digital networks and information flow"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative container py-24 md:py-32">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-white text-blue-900">Online Course</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Digital Exclusion & COVID-19 Misinformation
            </h1>
            <p className="text-xl text-blue-50 mb-8 leading-relaxed">
              Explore how power structures shaped information access during the pandemic through 
              Michel Foucault's critical framework. Learn to identify and resist misinformation 
              in the digital age.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/course">
                <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 gap-2">
                  <BookOpen className="w-5 h-5" />
                  Start Learning
                </Button>
              </Link>
              <Link href="/podcast">
                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white hover:bg-white/20 gap-2">
                  <Headphones className="w-5 h-5" />
                  Listen to Podcast
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What You'll Learn
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            This course combines critical theory, data analysis, and practical frameworks 
            to understand misinformation in the digital age.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle>Power-Knowledge Framework</CardTitle>
              <CardDescription>
                Understand Foucault's concepts of power, knowledge, and discourse as they apply 
                to modern information systems.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Network className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle>Digital Exclusion</CardTitle>
              <CardDescription>
                Examine how structural inequalities create barriers to information access 
                and amplify vulnerability to misinformation.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <GraduationCap className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle>Critical Media Literacy</CardTitle>
              <CardDescription>
                Develop skills to evaluate information sources, identify misinformation patterns, 
                and understand algorithmic amplification.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
              <CardTitle>Community Resistance</CardTitle>
              <CardDescription>
                Learn how marginalized communities created alternative learning spaces 
                to navigate misinformation collectively.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-red-600" />
              </div>
              <CardTitle>Case Studies</CardTitle>
              <CardDescription>
                Analyze real-world examples from the COVID-19 pandemic, including vaccine 
                misinformation and platform governance.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Headphones className="w-6 h-6 text-indigo-600" />
              </div>
              <CardTitle>Podcast Discussion</CardTitle>
              <CardDescription>
                Access an in-depth audio discussion that complements the written materials 
                with additional analysis and context.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Course Structure Section */}
      <section className="bg-white py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Course Structure
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Four comprehensive modules with interactive lessons and quizzes to test your knowledge.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <Badge className="w-fit mb-2">Module 1</Badge>
                <CardTitle>Power, Knowledge & COVID-19</CardTitle>
                <CardDescription>
                  Introduction to Foucault's framework and the pandemic information crisis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">5 lessons • 10 quiz questions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Badge className="w-fit mb-2">Module 2</Badge>
                <CardTitle>Digital Exclusion & Inequality</CardTitle>
                <CardDescription>
                  How structural barriers amplify vulnerability to misinformation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">5 lessons • 10 quiz questions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Badge className="w-fit mb-2">Module 3</Badge>
                <CardTitle>Algorithms & Post-Truth</CardTitle>
                <CardDescription>
                  Platform governance, algorithmic amplification, and epistemic crisis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">5 lessons • 10 quiz questions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Badge className="w-fit mb-2">Module 4</Badge>
                <CardTitle>Community Learning & Resistance</CardTitle>
                <CardDescription>
                  Alternative learning spaces and strategies for equitable access
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">5 lessons • 10 quiz questions</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20">
        <Card className="bg-gradient-to-r from-blue-600 to-purple-700 border-0 text-white">
          <CardContent className="py-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Begin Your Learning Journey?
            </h2>
            <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
              Start exploring how power structures shape information access and learn to 
              critically evaluate misinformation in the digital age.
            </p>
            <Link href="/course">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 gap-2">
                <BookOpen className="w-5 h-5" />
                Start the Course Now
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container text-center">
          <p className="text-sm">
            Based on research examining digital exclusion, misinformation, and adult learning during COVID-19
          </p>
        </div>
      </footer>
    </div>
  );
}
