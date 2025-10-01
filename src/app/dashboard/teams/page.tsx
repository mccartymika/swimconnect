'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Users, Trophy, MapPin, Search } from 'lucide-react'

// Mock data
const mockTeams = [
  {
    id: '1',
    name: 'Blue Wave Swim Club',
    teamType: 'CLUB',
    location: 'San Francisco, CA',
    memberCount: 45,
    logoUrl: '/placeholder-team-logo.jpg',
    description: 'Premier competitive swimming club focused on developing champions',
    recentActivity: 'Sarah Johnson set a new team record in 100 Free'
  },
  {
    id: '2',
    name: 'Thunder Swim Team',
    teamType: 'CLUB',
    location: 'Los Angeles, CA',
    memberCount: 32,
    logoUrl: '/placeholder-team-logo.jpg',
    description: 'Elite training program for serious competitive swimmers',
    recentActivity: 'Team won 1st place at Spring Invitational'
  },
  {
    id: '3',
    name: 'Aqua Sharks',
    teamType: 'HIGH_SCHOOL',
    location: 'San Diego, CA',
    memberCount: 28,
    logoUrl: '/placeholder-team-logo.jpg',
    description: 'High school swim team with a tradition of excellence',
    recentActivity: 'Emma Davis qualified for state championships'
  }
]

const mockMyTeams = [
  {
    id: '1',
    name: 'Blue Wave Swim Club',
    teamType: 'CLUB',
    location: 'San Francisco, CA',
    role: 'SWIMMER',
    joinedAt: '2023-09-01',
    logoUrl: '/placeholder-team-logo.jpg'
  }
]

export default function TeamsPage() {
  const [teams] = useState(mockTeams)
  const [myTeams] = useState(mockMyTeams)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [teamTypeFilter, setTeamTypeFilter] = useState('ALL')

  const filteredTeams = teams.filter(team => {
    const matchesSearch = team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         team.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = teamTypeFilter === 'ALL' || team.teamType === teamTypeFilter
    return matchesSearch && matchesType
  })

  const getTeamTypeColor = (type: string) => {
    switch (type) {
      case 'CLUB': return 'bg-blue-100 text-blue-800'
      case 'HIGH_SCHOOL': return 'bg-green-100 text-green-800'
      case 'SUMMER_LEAGUE': return 'bg-yellow-100 text-yellow-800'
      case 'COLLEGE': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Teams</h1>
          <p className="text-gray-600">Connect with swimming teams and communities</p>
        </div>
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Team
        </Button>
      </div>

      {/* My Teams */}
      {myTeams.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">My Teams</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myTeams.map((team) => (
              <Card key={team.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={team.logoUrl} alt={team.name} />
                      <AvatarFallback>{team.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{team.name}</h3>
                      <p className="text-sm text-gray-600 flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {team.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className={getTeamTypeColor(team.teamType)}>
                      {team.teamType.replace('_', ' ')}
                    </Badge>
                    <span className="text-sm text-gray-500">Member since {team.joinedAt}</span>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    View Team
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search teams..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select value={teamTypeFilter} onValueChange={setTeamTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Types</SelectItem>
                  <SelectItem value="CLUB">Club</SelectItem>
                  <SelectItem value="HIGH_SCHOOL">High School</SelectItem>
                  <SelectItem value="SUMMER_LEAGUE">Summer League</SelectItem>
                  <SelectItem value="COLLEGE">College</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Teams Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Discover Teams</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeams.map((team) => (
            <Card key={team.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={team.logoUrl} alt={team.name} />
                    <AvatarFallback>{team.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{team.name}</h3>
                    <p className="text-sm text-gray-600 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {team.location}
                    </p>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-4">{team.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-1" />
                    {team.memberCount} members
                  </div>
                  <Badge className={getTeamTypeColor(team.teamType)}>
                    {team.teamType.replace('_', ' ')}
                  </Badge>
                </div>

                <div className="text-xs text-gray-500 mb-4">
                  Recent: {team.recentActivity}
                </div>

                <Button className="w-full" variant="outline">
                  Join Team
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Create Team Form */}
      {showCreateForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Team</CardTitle>
            <CardDescription>Start a new swimming team or club</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="teamName">Team Name</Label>
                  <Input id="teamName" placeholder="Enter team name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teamType">Team Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select team type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CLUB">Club</SelectItem>
                      <SelectItem value="HIGH_SCHOOL">High School</SelectItem>
                      <SelectItem value="SUMMER_LEAGUE">Summer League</SelectItem>
                      <SelectItem value="COLLEGE">College</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="City, State" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Input id="description" placeholder="Brief team description" />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit">Create Team</Button>
                <Button type="button" variant="outline" onClick={() => setShowCreateForm(false)}>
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
