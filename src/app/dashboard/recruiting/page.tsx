'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  GraduationCap, 
  MapPin, 
  Trophy, 
  Star, 
  MessageSquare, 
  Plus,
  Search,
  Filter
} from 'lucide-react'

// Mock data
const mockRecruitingProfile = {
  id: '1',
  swimmerId: '1',
  videoHighlights: ['/placeholder-video1.mp4', '/placeholder-video2.mp4'],
  academicTranscript: '/placeholder-transcript.pdf',
  recommendationUrls: ['/placeholder-rec1.pdf', '/placeholder-rec2.pdf'],
  preferredDivision: 'D1',
  preferredLocation: 'California, Texas, Florida',
  contactEmail: 'sarah.johnson@example.com',
  contactPhone: '(555) 123-4567',
  isPublic: true
}

const mockCollegeInterests = [
  {
    id: '1',
    collegeName: 'Stanford University',
    division: 'D1',
    location: 'Stanford, CA',
    status: 'INTERESTED',
    lastContact: '2024-01-10',
    notes: 'Strong academic program, great swim team'
  },
  {
    id: '2',
    collegeName: 'UC Berkeley',
    division: 'D1',
    location: 'Berkeley, CA',
    status: 'CONTACTED',
    lastContact: '2024-01-08',
    notes: 'Coach reached out after state championships'
  },
  {
    id: '3',
    collegeName: 'UCLA',
    division: 'D1',
    location: 'Los Angeles, CA',
    status: 'VISITING',
    lastContact: '2024-01-05',
    notes: 'Campus visit scheduled for next month'
  }
]

const mockColleges = [
  {
    id: '1',
    name: 'Stanford University',
    division: 'D1',
    location: 'Stanford, CA',
    conference: 'Pac-12',
    coachName: 'Greg Meehan',
    teamWebsite: 'https://gostanford.com/swimming',
    description: 'Elite academic and athletic program with strong swimming tradition'
  },
  {
    id: '2',
    name: 'UC Berkeley',
    division: 'D1',
    location: 'Berkeley, CA',
    conference: 'Pac-12',
    coachName: 'Dave Durden',
    teamWebsite: 'https://calbears.com/swimming',
    description: 'Top-tier swimming program with excellent academics'
  },
  {
    id: '3',
    name: 'UCLA',
    division: 'D1',
    location: 'Los Angeles, CA',
    conference: 'Pac-12',
    coachName: 'Jordan Wolfrum',
    teamWebsite: 'https://uclabruins.com/swimming',
    description: 'Strong program in beautiful Los Angeles location'
  }
]

export default function RecruitingPage() {
  const [profile] = useState(mockRecruitingProfile)
  const [interests, setInterests] = useState(mockCollegeInterests)
  const [colleges] = useState(mockColleges)
  const [showAddInterest, setShowAddInterest] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [divisionFilter, setDivisionFilter] = useState('ALL')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'INITIAL': return 'bg-gray-100 text-gray-800'
      case 'CONTACTED': return 'bg-blue-100 text-blue-800'
      case 'INTERESTED': return 'bg-yellow-100 text-yellow-800'
      case 'VISITING': return 'bg-orange-100 text-orange-800'
      case 'OFFERED': return 'bg-green-100 text-green-800'
      case 'COMMITTED': return 'bg-purple-100 text-purple-800'
      case 'DECLINED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDivisionColor = (division: string) => {
    switch (division) {
      case 'D1': return 'bg-red-100 text-red-800'
      case 'D2': return 'bg-blue-100 text-blue-800'
      case 'D3': return 'bg-green-100 text-green-800'
      case 'NAIA': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredColleges = colleges.filter(college => {
    const matchesSearch = college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         college.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDivision = divisionFilter === 'ALL' || college.division === divisionFilter
    return matchesSearch && matchesDivision
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Recruiting</h1>
          <p className="text-gray-600">Manage your college recruiting journey</p>
        </div>
        <Button onClick={() => setShowAddInterest(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Interest
        </Button>
      </div>

      {/* Recruiting Profile Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <GraduationCap className="h-5 w-5 mr-2" />
            Recruiting Profile
          </CardTitle>
          <CardDescription>Your public recruiting profile for college coaches</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Profile Status</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Profile Visibility</span>
                  <Badge className={profile.isPublic ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                    {profile.isPublic ? 'Public' : 'Private'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Preferred Division</span>
                  <Badge className={getDivisionColor(profile.preferredDivision)}>
                    {profile.preferredDivision}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Preferred Location</span>
                  <span className="text-sm text-gray-900">{profile.preferredLocation}</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Contact Information</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Email</span>
                  <span className="text-sm text-gray-900">{profile.contactEmail}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Phone</span>
                  <span className="text-sm text-gray-900">{profile.contactPhone}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6">
            <h4 className="font-semibold text-gray-900 mb-3">Profile Materials</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <Trophy className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <p className="text-sm font-medium text-gray-900">Video Highlights</p>
                <p className="text-xs text-gray-600">{profile.videoHighlights.length} videos</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <GraduationCap className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <p className="text-sm font-medium text-gray-900">Academic Transcript</p>
                <p className="text-xs text-gray-600">Available</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <p className="text-sm font-medium text-gray-900">Recommendations</p>
                <p className="text-xs text-gray-600">{profile.recommendationUrls.length} letters</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* College Interests */}
      <Card>
        <CardHeader>
          <CardTitle>College Interests</CardTitle>
          <CardDescription>Track your interactions with college programs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {interests.map((interest) => (
              <div key={interest.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{interest.collegeName}</h4>
                    <p className="text-sm text-gray-600 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {interest.location}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getDivisionColor(interest.division)}>
                      {interest.division}
                    </Badge>
                    <Badge className={getStatusColor(interest.status)}>
                      {interest.status}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{interest.notes}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Last contact: {interest.lastContact}</span>
                  <Button size="sm" variant="outline">
                    <MessageSquare className="h-3 w-3 mr-1" />
                    Contact
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* College Search */}
      <Card>
        <CardHeader>
          <CardTitle>Discover Colleges</CardTitle>
          <CardDescription>Find swimming programs that match your interests</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search colleges..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={divisionFilter} onValueChange={setDivisionFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by division" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Divisions</SelectItem>
                  <SelectItem value="D1">Division I</SelectItem>
                  <SelectItem value="D2">Division II</SelectItem>
                  <SelectItem value="D3">Division III</SelectItem>
                  <SelectItem value="NAIA">NAIA</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Colleges Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredColleges.map((college) => (
              <div key={college.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">{college.name}</h4>
                    <p className="text-sm text-gray-600 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {college.location}
                    </p>
                  </div>
                  <Badge className={getDivisionColor(college.division)}>
                    {college.division}
                  </Badge>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{college.description}</p>
                
                <div className="text-xs text-gray-500 mb-3">
                  <p>Conference: {college.conference}</p>
                  <p>Coach: {college.coachName}</p>
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Star className="h-3 w-3 mr-1" />
                    Add Interest
                  </Button>
                  <Button size="sm" variant="outline">
                    <MessageSquare className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Interest Form */}
      {showAddInterest && (
        <Card>
          <CardHeader>
            <CardTitle>Add College Interest</CardTitle>
            <CardDescription>Track a new college program</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="collegeName">College Name</Label>
                  <Input id="collegeName" placeholder="Enter college name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="division">Division</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select division" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="D1">Division I</SelectItem>
                      <SelectItem value="D2">Division II</SelectItem>
                      <SelectItem value="D3">Division III</SelectItem>
                      <SelectItem value="NAIA">NAIA</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="City, State" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="INITIAL">Initial</SelectItem>
                      <SelectItem value="CONTACTED">Contacted</SelectItem>
                      <SelectItem value="INTERESTED">Interested</SelectItem>
                      <SelectItem value="VISITING">Visiting</SelectItem>
                      <SelectItem value="OFFERED">Offered</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" placeholder="Add any notes about this college..." />
              </div>
              <div className="flex gap-2">
                <Button type="submit">Add Interest</Button>
                <Button type="button" variant="outline" onClick={() => setShowAddInterest(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
