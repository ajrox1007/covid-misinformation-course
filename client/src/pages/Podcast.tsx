import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Headphones } from "lucide-react";
import { Link } from "wouter";

export default function Podcast() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="container py-4">
          <Link href="/course">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Course
            </Button>
          </Link>
        </div>
      </header>

      <main className="container py-12">
        <div className="max-w-4xl mx-auto">
          {/* Podcast Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-6">
              <Headphones className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Course Podcast
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Listen to an in-depth discussion on Foucault's power-knowledge framework and its application to COVID-19 misinformation
            </p>
          </div>

          {/* Audio Player Card */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">
                Foucault, Power-Knowledge, and COVID-19 Misinformation
              </CardTitle>
              <CardDescription>
                A comprehensive exploration of how power structures shaped information access during the pandemic
              </CardDescription>
            </CardHeader>
            <CardContent>
              <audio 
                controls 
                className="w-full"
                preload="metadata"
              >
                <source src="/podcast.m4a" type="audio/mp4" />
                Your browser does not support the audio element.
              </audio>
            </CardContent>
          </Card>

          {/* Podcast Description */}
          <Card>
            <CardHeader>
              <CardTitle>About This Podcast</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                This podcast provides a comprehensive overview of the research presented in this course, 
                exploring the intersection of digital exclusion, misinformation, and adult learning during 
                the COVID-19 pandemic through the lens of Michel Foucault's power-knowledge framework.
              </p>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Topics Covered:</h3>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li>Foucault's concepts of power, knowledge, and discourse</li>
                  <li>How power structures shaped COVID-19 information access</li>
                  <li>Digital exclusion and its impact on marginalized communities</li>
                  <li>The role of algorithms in amplifying misinformation</li>
                  <li>Community-based learning as resistance</li>
                  <li>Policy implications for equitable information access</li>
                </ul>
              </div>

              <p className="text-sm text-gray-600 italic">
                This audio complements the written course materials and provides additional context 
                and analysis of the research findings.
              </p>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="mt-8 text-center">
            <Link href="/course">
              <Button size="lg" className="gap-2">
                Explore the Course Modules
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
