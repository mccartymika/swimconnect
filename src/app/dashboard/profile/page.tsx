'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Edit, Save, X, Trophy, Users, MapPin, Calendar, GraduationCap } from 'lucide-react'

// Mock user data
const mockUser = {
  id: '1',
  name: 'Sarah Johnson',
  email: 'sarah.johnson@example.com',
  profilePhotoUrl: '/placeholder-avatar.jpg',
  bio: 'Competitive swimmer with a passion for freestyle events. Always striving to improve and help others reach their goals.',
  location: 'San Francisco, CA',
  graduationYear: 2025,
  recruitingStatus: 'UNCOMMITTED',
  team: 'Blue Wave Swim Club',
  height: 68, // inches
  weight: 145, // pounds
  academicGpa: 3.8,
  testScores: {
    sat: 1350,
    act: 30
  },
  primaryEvents: ['100 Free', '200 Free'],
  secondaryEvents: ['50 Free', '500 Free'],
  personalBests: [
    { event: '50 Free', time: '23.45', course: 'SCY' },
    { event: '100 Free', time: '52.34', course: 'SCY' },
    { event: '200 Free', time: '1:52.67', course: 'SCY' },
    { event: '500 Free', time: '5:12.45', course: 'SCY' }
  ]
}

export default function ProfilePage() {
  const [user, setUser] = useState(mockUser)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(user)

  const handleEdit = () => {
    setEditData(user)
    setIsEditing(true)
  }

  const handleSave = () => {
    setUser(editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData(user)
    setIsEditing(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setEditData(prev => ({ ...prev, [field]: value }))
  }

  const getRecruitingStatusColor = (status: string) => {
    switch (status) {
      case 'UNCOMMITTED': return 'bg-gray-100 text-gray-800'
      case 'COMMITTED': return 'bg-green-100 text-green-800'
      case 'VERBAL': return 'bg-blue-100 text-blue-800'
      case 'SIGNED': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600">Manage your swimming profile and recruiting information</p>
        </div>
        {!isEditing ? (
          <Button onClick={handleEdit}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
            <Button variant="outline" onClick={handleCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        )}
      </div>

      {/* Profile Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.profilePhotoUrl} alt={user.name} />
              <AvatarFallback className="text-lg">
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                    <span className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {user.location}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      Class of {user.graduationYear}
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {user.team}
                    </span>
                  </div>
                </div>
                <Badge className={getRecruitingStatusColor(user.recruitingStatus)}>
                  {user.recruitingStatus}
                </Badge>
              </div>
              
              {isEditing ? (
                <Textarea
                  value={editData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  placeholder="Tell us about yourself..."
                  className="mb-4"
                />
              ) : (
                <p className="text-gray-700 mb-4">{user.bio}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Personal Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Basic details about yourself</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="height">Height (inches)</Label>
                {isEditing ? (
                  <Input
                    id="height"
                    type="number"
                    value={editData.height}
                    onChange={(e) => handleInputChange('height', e.target.value)}
                  />
                ) : (
                  <p className="text-sm text-gray-600">{user.height}"</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (lbs)</Label>
                {isEditing ? (
                  <Input
                    id="weight"
                    type="number"
                    value={editData.weight}
                    onChange={(e) => handleInputChange('weight', e.target.value)}
                  />
                ) : (
                  <p className="text-sm text-gray-600">{user.weight} lbs</p>
                )}
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              {isEditing ? (
                <Input
                  id="location"
                  value={editData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                />
              ) : (
                <p className="text-sm text-gray-600">{user.location}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="recruitingStatus">Recruiting Status</Label>
              {isEditing ? (
                <Select value={editData.recruitingStatus} onValueChange={(value) => handleInputChange('recruitingStatus', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="UNCOMMITTED">Uncommitted</SelectItem>
                    <SelectItem value="COMMITTED">Committed</SelectItem>
                    <SelectItem value="VERBAL">Verbal</SelectItem>
                    <SelectItem value="SIGNED">Signed</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <Badge className={getRecruitingStatusColor(user.recruitingStatus)}>
                  {user.recruitingStatus}
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Academic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <GraduationCap className="h-5 w-5 mr-2" />
              Academic Information
            </CardTitle>
            <CardDescription>Your academic achievements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="gpa">GPA</Label>
              {isEditing ? (
                <Input
                  id="gpa"
                  type="number"
                  step="0.1"
                  value={editData.academicGpa}
                  onChange={(e) => handleInputChange('academicGpa', e.target.value)}
                />
              ) : (
                <p className="text-sm text-gray-600">{user.academicGpa}</p>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sat">SAT Score</Label>
                {isEditing ? (
                  <Input
                    id="sat"
                    type="number"
                    value={editData.testScores.sat}
                    onChange={(e) => handleInputChange('testScores', JSON.stringify({
                      ...editData.testScores,
                      sat: parseInt(e.target.value)
                    }))}
                  />
                ) : (
                  <p className="text-sm text-gray-600">{user.testScores.sat}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="act">ACT Score</Label>
                {isEditing ? (
                  <Input
                    id="act"
                    type="number"
                    value={editData.testScores.act}
                    onChange={(e) => handleInputChange('testScores', JSON.stringify({
                      ...editData.testScores,
                      act: parseInt(e.target.value)
                    }))}
                  />
                ) : (
                  <p className="text-sm text-gray-600">{user.testScores.act}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Swimming Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Trophy className="h-5 w-5 mr-2" />
            Swimming Information
          </CardTitle>
          <CardDescription>Your swimming events and personal bests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Primary Events</h4>
              <div className="space-y-2">
                {user.primaryEvents.map((event, index) => (
                  <Badge key={index} variant="secondary" className="mr-2">
                    {event}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Secondary Events</h4>
              <div className="space-y-2">
                {user.secondaryEvents.map((event, index) => (
                  <Badge key={index} variant="outline" className="mr-2">
                    {event}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold text-gray-900 mb-3">Personal Bests</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {user.personalBests.map((pb, index) => (
                <div key={index} className="bg-blue-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-600">{pb.event}</p>
                  <p className="text-xl font-bold text-blue-900">{pb.time}</p>
                  <p className="text-xs text-gray-500">{pb.course}</p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
