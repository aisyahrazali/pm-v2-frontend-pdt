import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { Badge } from '../../../../components/ui/badge';
import { Button } from '../../../../components/ui/button';
import {
  UserPlus,
  Plus,
  Star,
  TrendingUp,
  Users,
  Sparkles,
  Rocket,
  Calendar,
  Award
} from 'lucide-react';

export default function HRServicesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl">HR Services</h1>
            <Badge className="bg-new-gradient flex items-center space-x-1">
              <Sparkles className="h-3 w-3" />
              <span>NEW</span>
            </Badge>
          </div>
          <p className="text-muted-foreground">Next-generation human resources management system</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Get Started
        </Button>
      </div>

      {/* Hero Section */}
      <Card className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-2 border-dashed border-blue-200">
        <CardContent className="p-8 text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-purple-brand rounded-full flex items-center justify-center">
            <UserPlus className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl mb-4">Coming Soon: Advanced HR Management</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Streamline your human resources operations with comprehensive employee management,
            automated workflows, and intelligent analytics for better workforce decisions.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            <Badge variant="outline" className="bg-white/80">
              <Users className="w-3 h-3 mr-1" />
              Employee Management
            </Badge>
            <Badge variant="outline" className="bg-white/80">
              <Calendar className="w-3 h-3 mr-1" />
              Leave Management
            </Badge>
            <Badge variant="outline" className="bg-white/80">
              <Award className="w-3 h-3 mr-1" />
              Performance Tracking
            </Badge>
          </div>
          <Button size="lg" className="bg-gradient-purple-brand hover:opacity-90">
            <Star className="w-4 h-4 mr-2" />
            Join Beta Waitlist
          </Button>
        </CardContent>
      </Card>

      {/* Features Preview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-all duration-200">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <CardTitle>Employee Database</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Comprehensive employee profiles with document management, contact details, and role assignments.
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <CardTitle>Leave Management</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Automated leave application, approval workflows, and calendar integration for seamless scheduling.
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-200">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <CardTitle>Performance Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Real-time performance metrics, goal tracking, and automated reporting for informed decisions.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Comparison with Current System */}
      <Card>
        <CardHeader>
          <CardTitle>HR Services vs Traditional Management</CardTitle>
          <p className="text-muted-foreground">Experience the difference with modern HR technology</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-medium mb-4 text-gray-600">Traditional HR Management</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                  <span>Manual paperwork processes</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                  <span>Limited employee visibility</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                  <span>Time-consuming approvals</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                  <span>Basic reporting capabilities</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-4 text-blue-600">HR Services</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>Digital-first workflows</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>360° employee profiles</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>Automated approval chains</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span>Advanced analytics & insights</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span>Mobile-first experience</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span>AI-powered recommendations</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Development Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Development Progress</CardTitle>
          <p className="text-muted-foreground">Track our progress towards the beta release</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Core HR Framework</span>
                <span className="text-green-600 font-medium">Completed</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div className="h-2 bg-green-500 rounded-full w-full"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Employee Management</span>
                <span className="text-blue-600 font-medium">90% Complete</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div className="h-2 bg-blue-500 rounded-full w-[90%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Leave Management System</span>
                <span className="text-purple-600 font-medium">75% Complete</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div className="h-2 bg-purple-500 rounded-full w-[75%]"></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Performance Analytics</span>
                <span className="text-orange-600 font-medium">60% Complete</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div className="h-2 bg-orange-500 rounded-full w-[60%]"></div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Rocket className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-medium text-blue-900">Beta Release Target</p>
                <p className="text-sm text-blue-700">Expected Q3 2024 - Join the waitlist to be notified!</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}