import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Switch } from '../components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Camera } from 'lucide-react';

export function Settings() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <h1 className="text-xl md:text-2xl font-semibold text-white">Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <Card className="p-4 sm:p-6 lg:col-span-2 bg-[#1a1d29] border-gray-800">
          <h3 className="text-lg mb-6 text-white">Profile Information</h3>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <Avatar className="w-20 h-20">
                <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" />
                <AvatarFallback>MA</AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
            <div>
              <h4 className="font-semibold text-white">Mohamud Gaacir</h4>
              <p className="text-sm text-gray-400">mohamud@moga.com</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-gray-300">First Name</Label>
                <Input defaultValue="Mohamud" className="bg-[#0f1117] border-gray-700 text-white" />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Last Name</Label>
                <Input defaultValue="Gaacir" className="bg-[#0f1117] border-gray-700 text-white" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-gray-300">Email</Label>
              <Input type="email" defaultValue="mohamud@moga.com" className="bg-[#0f1117] border-gray-700 text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-300">Phone Number</Label>
              <Input type="tel" defaultValue="+1 (555) 123-4567" className="bg-[#0f1117] border-gray-700 text-white" />
            </div>
            <Button className="bg-primary hover:bg-primary/90">Save Changes</Button>
          </div>
        </Card>

        <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
          <h3 className="text-lg mb-6 text-white">Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Email Notifications</p>
                <p className="text-xs text-gray-400">Receive email updates</p>
              </div>
              <Switch defaultChecked className="bg-orange-500" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">SMS Alerts</p>
                <p className="text-xs text-gray-400">Transaction alerts via SMS</p>
              </div>
              <Switch defaultChecked className="bg-orange-500" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Two-Factor Auth</p>
                <p className="text-xs text-gray-400">Extra security layer</p>
              </div>
              <Switch className="bg-orange-500" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">Dark Mode</p>
                <p className="text-xs text-gray-400">Toggle dark theme</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-4 sm:p-6 bg-[#1a1d29] border-gray-800">
        <h3 className="text-lg mb-4 text-white">Security</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-gray-300">Current Password</Label>
            <Input type="password" placeholder="Enter current password" className="bg-[#0f1117] border-gray-700 text-white placeholder:text-gray-500" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-gray-300">New Password</Label>
              <Input type="password" placeholder="Enter new password" className="bg-[#0f1117] border-gray-700 text-white placeholder:text-gray-500" />
            </div>
            <div className="space-y-2">
              <Label className="text-gray-300">Confirm Password</Label>
              <Input type="password" placeholder="Confirm new password" className="bg-[#0f1117] border-gray-700 text-white placeholder:text-gray-500" />
            </div>
          </div>
          <Button className="bg-primary hover:bg-primary/90">Update Password</Button>
        </div>
      </Card>
    </div>
  );
}
