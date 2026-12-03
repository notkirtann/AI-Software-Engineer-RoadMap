# Creating AWS Account
Login to AWS Management Console and click on "Create an AWS Account". Follow the prompts to set up your account, including providing your email address, password, and payment information. Once your account is created, you can access the AWS Management Console to manage your services.

# Creating IAM User and Assigning Permissions
1. Log in to the AWS Management Console.
2. Navigate to the IAM (Identity and Access Management) service.
3. Click on "Users" in the left-hand menu, then click on "Add user".
4. Enter a username for the new user and select the type of access (Programmatic access, AWS Management Console access, or both).
5. Click "Next: Permissions" to assign permissions to the user. You can either add the user to a group with predefined permissions, copy permissions from an existing user, or attach policies directly.
6. Review the permissions and click "Next: Tags" to add any optional tags for the user.
7. Click "Next: Review" to review the user details and permissions.
8. Click "Create user" to finalize the creation of the IAM user. You will be provided with the user's access credentials, which you should securely store.

# Why Use IAM Users and Roles
IAM users and roles are essential for managing access to AWS resources securely. Here are some reasons to use IAM users and roles:
- **Granular Access Control**: IAM allows you to define specific permissions for each user or role, ensuring that individuals only have access to the resources they need.
- **Security Best Practices**: By using IAM users and roles, you can follow security best practices, such as the principle of least privilege, which minimizes the risk of unauthorized access.
- **Temporary Access**: IAM roles can be used to grant temporary access to AWS resources, which is useful for scenarios like cross-account access or granting permissions to applications running on EC2 instances.

# What is ARN
ARN is an Amazon Resource Name, which is a unique identifier for AWS resources. It follows a specific format that includes the service name, region, account ID, resource type, and resource name. For example, an ARN for an S3 bucket might look like this: `arn:aws:s3:::my-bucket-name`. ARNs are used in IAM policies to specify which resources the policy applies to.
For every AWS resource, there is a unique ARN that can be used to reference it in IAM policies, API calls, and other AWS services. Understanding ARNs is crucial for managing permissions and access control in AWS.


# How to login as IAM User
To log in as an IAM user, follow these steps:
1. Once account is created we need to grant/unable the console access for the IAM user. This can be done by navigating to the IAM service in the AWS Management Console, selecting the user, go to security credentials, and enable console access.
2. Copy the credentials (username and password) provided during the IAM user creation process.
3. login using it

# How to give permisson to IAM user using ploicy 
### Policy writing syntax
```json
{
  "Version":"2012-10-17",
  "Statement":[
    {
      "Sid":"S3 Access Allow", 
      // Sid Unique can be any string but should be unique for each statement and related so we can identify it easily
      "Effect":"Allow",
      // Effect can be Allow or Deny, Allow means we are allowing the action and Deny means we are denying the action
      "Action":"s3:*",
      // Action can be any AWS service name, we can also specify the action like s3:ListBucket, s3:GetObject etc
      "Resource":"*"
      // * means all resources, we can also specify the resource ARN here
    }
  ]
}
```
creating a policy in AWS IAM allows you to define permissions for users, groups, or roles. The above JSON structure is an example of a policy that grants full access to all S3 resources.

### Steps to create a policy in AWS IAM:
1. Go to IAM service in the AWS Management Console.
2. Click on "Policies" in the left-hand menu, then click on "Create policy".
3. Choose the "JSON" tab and paste the policy JSON structure into the editor.
4. Click "Review policy" to review the policy details.
5. Provide a name and description for the policy, then click "Create policy" to finalize the creation of the policy.

### Steps to attach a policy to an IAM user:
1. Go to IAM service in the AWS Management Console.
2. Click on "Users" in the left-hand menu, then select the user you want to attach the policy to.
3. Click on the "Permissions" tab, then click "Add permissions".
4. Choose "Attach policies directly" and search for the policy you created.
5. Select the policy and click "Next: Review" to review the permissions.
6. Click "Add permissions" to finalize the attachment of the policy to the IAM user.

# Creating a Group and Assigning Permissions
## Benefits of using groups in IAM:
- **Simplified Management**: Groups allow you to manage permissions for multiple users at once, making it easier to maintain and update access controls.
- **Consistency**: By assigning permissions to a group, you ensure that all users in the group have the same level of access, reducing the risk of inconsistencies in permissions.
- **Scalability**: As your organization grows, you can easily add new users to existing groups without having to configure permissions for each user individually.
- **Role-Based Access Control**: Groups can be used to implement role-based access control (RBAC), where users are assigned to groups based on their job functions, ensuring that they have the appropriate level of access to resources.

- Example: You can create a group called "Developers" and assign it permissions to access specific AWS services like EC2 and S3. When new developers join the team, you can simply add them to the "Developers" group, and they will automatically inherit the permissions assigned to that group.

## Steps to create a group in AWS IAM:
1. Go to IAM service in the AWS Management Console.
2. Click on "IAM User Groups" in the left-hand menu, then click on "Create New Group".
3. Enter a name for the group and click "Next Step" to proceed to the permissions page.
4. On the permissions page, you can either attach existing policies to the group or create a new policy. Select the desired policies and click "Next Step".
5. Review the group details and click "Create Group" to finalize the creation of the group.
6. Add Users to the group by selecting the group, clicking on the "Users" tab, and then clicking "Add Users". Select the users you want to add to the group and click "Add Users" to complete the process.
7. Once the group is created and users are added, they will inherit the permissions assigned to the group, allowing them to access the specified AWS resources.